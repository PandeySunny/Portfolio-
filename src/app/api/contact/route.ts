import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/data/content";

interface ContactPayload {
  name?: string;
  email?: string;
  roleContext?: string;
  message?: string;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ContactPayload;
    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const roleContext = body.roleContext?.trim() || "Not specified";
    const message = body.message?.trim() || "";

    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
      return NextResponse.json(
        { error: "Please complete name, valid email, and a message of at least 10 characters." },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || SITE_CONFIG.email;
    const fromEmail = process.env.RESEND_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

    if (resendKey) {
      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio Inquiry] ${name} — ${roleContext}`,
          text: `Name: ${name}\nEmail: ${email}\nRole / Focus: ${roleContext}\n\nMessage:\n${message}`,
        }),
      });

      if (!resendResponse.ok) {
        const errText = await resendResponse.text();
        console.error(
          JSON.stringify({
            event: "resend_api_error",
            status: resendResponse.status,
            detail: errText,
          })
        );
        return NextResponse.json(
          { error: "Email delivery failed. Please email pandeysunny7087@gmail.com directly." },
          { status: 502 }
        );
      }

      console.info(
        JSON.stringify({
          event: "contact_email_sent",
          roleContext,
        })
      );

      return NextResponse.json({
        ok: true,
        message: "Message sent! I'll get back to you shortly.",
      });
    }

    // Transparent fallback when no email provider env var is configured yet
    console.info(
      JSON.stringify({
        event: "contact_preview_mode",
        roleContext,
      })
    );

    return NextResponse.json({
      ok: true,
      mode: "preview",
      message:
        "Validated in preview mode — add RESEND_API_KEY or NEXT_PUBLIC_FORMSPREE_ENDPOINT in .env.local for live delivery.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
