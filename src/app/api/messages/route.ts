import { createClient } from "@supabase/supabase-js";

type MessagePayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
};

export async function POST(request: Request) {
  let body: MessagePayload;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Please submit a valid message form." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 100) {
    return Response.json({ error: "Please enter a name between 2 and 100 characters." }, { status: 400 });
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (message.length < 10 || message.length > 5000) {
    return Response.json({ error: "Please enter a message between 10 and 5000 characters." }, { status: 400 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    console.error("Message service is missing Supabase environment configuration.");
    return Response.json({ error: "Message service is not configured yet. Please email me directly." }, { status: 503 });
  }

  try {
    const supabase = createClient(url, anonKey);
    const { error } = await supabase.from("messages").insert({ name, email, message });

    if (error) {
      console.error("Message insert failed:", error.code, error.message);
      if (error.code === "42501") {
        return Response.json({ error: "The database is not accepting messages yet. Please email me directly." }, { status: 503 });
      }
      return Response.json({ error: "Sorry, the database could not save your message. Please try again later." }, { status: 503 });
    }

    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Message service request failed:", error);
    return Response.json({ error: "The message service is temporarily unavailable. Please try again later." }, { status: 503 });
  }
}
