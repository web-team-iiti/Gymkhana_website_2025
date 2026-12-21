import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { query } from "@/config/db";
import { supabase } from "@/config/supabase";
import { readPdfUpload } from "@/config/uploads";
import { BUDGET_NOT_READY_MESSAGE, budgetColumnsReady, parseBudget } from "@/config/proposalBudget";

// POST /api/proposals/create
// GS (gs_snt) submits a new proposal PDF. It starts at OFFICE_REVIEW.
export async function POST(req) {
  try {
    const session = await auth();
    if (!session || session.user.role !== "gs_snt") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("file");
    const title = formData.get("title");
    const description = formData.get("description");
    const priority = formData.get("priority");
    const userId = session.user.id;

    if (!title) {
      return NextResponse.json({ message: "Missing title" }, { status: 400 });
    }

    // Optional budget: "" means none, otherwise a list of line items.
    const budget = parseBudget(formData.get("budget"));
    if (!budget.ok) {
      return NextResponse.json({ message: budget.message }, { status: 400 });
    }
    if (budget.items && !(await budgetColumnsReady())) {
      return NextResponse.json({ message: BUDGET_NOT_READY_MESSAGE }, { status: 409 });
    }

    const upload = await readPdfUpload(file);
    if (!upload.ok) {
      return NextResponse.json({ message: upload.message }, { status: 400 });
    }

    // Upload Logic
    const fileName = `${Date.now()}-${crypto.randomUUID()}.pdf`;

    const { error: uploadError } = await supabase.storage
      .from("proposals")
      .upload(fileName, upload.buffer, {
        contentType: "application/pdf",
        upsert: false
      });

    if (uploadError) throw new Error("Storage Error: " + uploadError.message);

    const { data: urlData } = supabase.storage
      .from("proposals")
      .getPublicUrl(fileName);

    const finalPdfUrl = urlData.publicUrl;

    // Database Insert (budget columns only when there is a budget, so
    // proposals without one work whether or not the migration has run)
    const proposalResult = budget.items
      ? await query(
          `INSERT INTO proposals (title, description, priority, pdf_url, created_by, current_stage, budget_items, budget_total)
           VALUES ($1, $2, $3, $4, $5, 'OFFICE_REVIEW', $6::jsonb, $7)
           RETURNING id;`,
          [title, description, priority, finalPdfUrl, userId, JSON.stringify(budget.items), budget.total]
        )
      : await query(
          `INSERT INTO proposals (title, description, priority, pdf_url, created_by, current_stage)
           VALUES ($1, $2, $3, $4, $5, 'OFFICE_REVIEW')
           RETURNING id;`,
          [title, description, priority, finalPdfUrl, userId]
        );
    const newProposalId = proposalResult.rows[0].id;

    // Log Entry
    const logSql = `
      INSERT INTO proposal_logs (proposal_id, action_by, action, remark, new_stage)
      VALUES ($1, $2, 'CREATED', 'Initial Submission by GS', 'OFFICE_REVIEW');
    `;
    await query(logSql, [newProposalId, userId]);
    return NextResponse.json({ message: "Success", id: newProposalId }, { status: 201 });
  } catch (error) {
    console.error("Proposal Create Error:", error);
    return NextResponse.json({ message: "Server Error" }, { status: 500 });
  }
}
