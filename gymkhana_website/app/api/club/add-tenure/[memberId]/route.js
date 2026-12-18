import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { query } from "@/config/db";

// POST /api/club/add-tenure/:memberId
// Club head sets the tenure dates for one of their own club's members.
// This moves the member to TENURE_ADDED, i.e. into the GS approval queue.
export async function POST(req, { params }) {
  try {
    const session = await auth();
    if (!session?.user || session.user.role !== "club_head") {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const { memberId } = await params;
    const { tenure_start, tenure_end } = await req.json();

    if (!memberId || !tenure_start || !tenure_end) {
      return NextResponse.json(
        { success: false, message: "Member, tenure start and tenure end are required" },
        { status: 400 }
      );
    }

    if (new Date(tenure_start) >= new Date(tenure_end)) {
      return NextResponse.json(
        { success: false, message: "Tenure start must be before tenure end" },
        { status: 400 }
      );
    }

    // Only update the member if they belong to this club head's club
    const result = await query(
      `
      UPDATE club_members cm
      SET tenure_start = $1,
          tenure_end = $2,
          status = 'TENURE_ADDED'
      FROM clubs c
      WHERE cm.member_id = $3
        AND cm.club_id = c.club_id
        AND c.club_head_id = $4
      `,
      [tenure_start, tenure_end, memberId, session.user.id]
    );

    if (result.rowCount === 0) {
      return NextResponse.json(
        { success: false, message: "Member not found in your club" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Add Tenure Error:", err);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
