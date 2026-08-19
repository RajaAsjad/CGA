import { NextResponse } from "next/server";
import { contactCopy, site } from "@/content/site";

const topicLabel = (value: string) =>
  contactCopy.topics.find((t) => t.value === value)?.label || "Other";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const message = String(body.message || "").trim();
    const topic = String(body.topic || "other");
    const newsletter = Boolean(body.newsletter);

    if (!name || !email || !message || !email.includes("@")) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const payload = {
      name,
      email,
      topic: topicLabel(topic),
      topicValue: topic,
      message,
      newsletter,
      to: site.email,
    };

    const endpoint = process.env.FORM_ENDPOINT;
    if (endpoint) {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        return NextResponse.json({ ok: false }, { status: 502 });
      }
    }

    return NextResponse.json({
      ok: true,
      mailerlite: topic === "training",
      newsletter,
    });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
