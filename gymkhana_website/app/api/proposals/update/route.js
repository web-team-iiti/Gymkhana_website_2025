import { NextResponse } from "next/server";
import { auth } from "@/auth";
import pool from "@/config/db";

// Proposal approval chain:
//   OFFICE_REVIEW --office--> ADOSA_REVIEW --adosa--> DOSA_REVIEW --dosa--> APPROVED
// Any reviewer can also REVERT (back to the GS as NEEDS_CORRECTION) or REJECT,
// but only while the proposal is at *their* stage.
const WORKFLOW = {
  office: {
    stage: "OFFICE_REVIEW",
    actions: { FORWARD: "ADOSA_REVIEW", REVERT: "NEEDS_CORRECTION", REJECT: "REJECTED" },
  },
  adosa: {
    stage: "ADOSA_REVIEW",
    actions: { FORWARD: "DOSA_REVIEW", REVERT: "NEEDS_CORRECTION", REJECT: "REJECTED" },
  },
  dosa: {
    stage: "DOSA_REVIEW",
    actions: { APPROVE: "APPROVED", FORWARD: "APPROVED", REVERT: "NEEDS_CORRECTION", REJECT: "REJECTED" },
  },
};

export async function POST(req) {
  const session = await auth();
  if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const step = WORKFLOW[session.user.role];
  if (!step) {
    return NextResponse.json({ message: "Your role cannot review proposals." }, { status: 403 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid request body" }, { status: 400 });
  }

  const { proposalId, action, remark } = body || {};
  const newStage = step.actions[action];

  if (!proposalId || !newStage) {
    return NextResponse.json({ message: "Invalid proposal or action." }, { status: 400 });
  }

  let client;
  try {
    client = await pool.connect();
    await client.query("BEGIN");

    // Only moves the proposal if it is still at this reviewer's stage
    // (prevents skipping stages and acting on finished proposals).
    const updated = await client.query(
      `UPDATE proposals
       SET current_stage = $1, updated_at = NOW()
       WHERE id = $2 AND current_stage = $3`,
      [newStage, proposalId, step.stage]
    );

    if (updated.rowCount === 0) {
      await client.query("ROLLBACK");
      return NextResponse.json(
        { message: "This proposal is not waiting for your review." },
        { status: 409 }
      );
    }

    await client.query(
      `INSERT INTO proposal_logs (proposal_id, action_by, action, remark, previous_stage, new_stage)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [proposalId, session.user.id, action, remark || null, step.stage, newStage]
    );

    await client.query("COMMIT");
    return NextResponse.json({ message: "Updated successfully" });
  } catch (error) {
    await client?.query("ROLLBACK").catch(() => {});
    console.error("Proposal Update Error:", error);
    return NextResponse.json({ message: "Server Error" }, { status: 500 });
  } finally {
    client?.release();
  }
}
