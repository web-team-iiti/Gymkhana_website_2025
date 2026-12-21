import { NextResponse } from "next/server";
import { query } from "@/config/db";
import { auth } from "@/auth";
import { readOptionalEventFields, OPTIONAL_EVENT_FIELDS } from "@/components/events/eventFields";

export async function PUT(req) {
    try {
        const session = await auth(); 
        if (!session || session.user.role !== "gs_snt") {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        const { id, title, subtitle, date, description } = body;

        const { values: extra, error: extraError } = readOptionalEventFields((k) => body[k]);
        if (extraError) {
            return NextResponse.json({ message: extraError }, { status: 400 });
        }

        // Optional fields are always written (null clears them).
        const extraSet = OPTIONAL_EVENT_FIELDS.map((key, i) => `${key} = $${i + 6}`).join(", ");
        const sql = `
      UPDATE events 
      SET title = $1, subtitle = $2, event_date = $3, description = $4, ${extraSet}, updated_at = NOW()
      WHERE id = $5
    `;

        await query(sql, [title, subtitle, date, description, id, ...OPTIONAL_EVENT_FIELDS.map((k) => extra[k])]);

        return NextResponse.json({ message: "Updated successfully" });

    } catch (error) {
        console.error("Update Error:", error);
        if (error.code === "42703") {
            return NextResponse.json(
                { message: "The event details columns are missing. Run db/migrations/20261221_add_event_details.sql in the Supabase SQL Editor." },
                { status: 500 }
            );
        }
        return NextResponse.json({ message: "Server Error" }, { status: 500 });
    }
}