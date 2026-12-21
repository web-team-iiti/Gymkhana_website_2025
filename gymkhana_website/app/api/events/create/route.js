import { NextResponse } from "next/server";
import { query } from "@/config/db";
import { auth } from "@/auth";
import { supabase } from "@/config/supabase"; // Now imports from the shared file
import { readOptionalEventFields } from "@/components/events/eventFields";

export async function POST(req) {
  try {
    const session = await auth();
    
    // 1. Auth Check
    if (!session || session.user.role !== "gs_snt") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const title = formData.get("title");
    const subtitle = formData.get("subtitle");
    const date = formData.get("date");
    const description = formData.get("description");

    // Optional details (venue, times, registration, results)
    const { values: extra, error: extraError } = readOptionalEventFields((k) => formData.get(k));
    if (extraError) {
      return NextResponse.json({ message: extraError }, { status: 400 });
    }
    
    // Events allow MULTIPLE files, so we use .getAll()
    const files = formData.getAll("images"); 

    const imageUrls = [];

    // 2. Upload Loop (Matches your Proposal Logic)
    for (const file of files) {
        // Create unique filename
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
        
        // Convert to Buffer
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        // Upload to 'event-images' bucket
        const { error: uploadError } = await supabase
            .storage
            .from('event-images') // Ensure this bucket exists in Supabase
            .upload(fileName, buffer, {
                contentType: file.type,
                upsert: false
            });

        if (uploadError) {
            console.error("Supabase Upload Error:", uploadError);
            throw new Error("Failed to upload image");
        }

        // Get Public URL
        const { data: urlData } = supabase
            .storage
            .from('event-images')
            .getPublicUrl(fileName);
            
        imageUrls.push(urlData.publicUrl);
    }

    // 3. Database Insert
    // Optional columns are only written when filled in, so events without
    // them still save even if the event-details migration hasn't been run.
    const columns = ["title", "subtitle", "event_date", "description", "image_urls", "created_by"];
    const values = [title, subtitle, date, description, imageUrls, session.user.id];
    for (const [key, value] of Object.entries(extra)) {
      if (value !== null) {
        columns.push(key);
        values.push(value);
      }
    }
    const placeholders = values.map((_, i) => `$${i + 1}`).join(", ");
    const sql = `INSERT INTO events (${columns.join(", ")}) VALUES (${placeholders})`;

    await query(sql, values);

    return NextResponse.json({ message: "Event created successfully" }, { status: 201 });

  } catch (error) {
    console.error("Event Create Error:", error);
    if (error.code === "42703") {
      return NextResponse.json(
        { message: "The event details columns are missing. Run db/migrations/20261221_add_event_details.sql in the Supabase SQL Editor." },
        { status: 500 }
      );
    }
    return NextResponse.json({ message: "Server Error", error: error.message }, { status: 500 });
  }
}