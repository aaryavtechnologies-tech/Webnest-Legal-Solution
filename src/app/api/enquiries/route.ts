import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import nodemailer from "nodemailer";

interface EnquiryPayload {
  fullName?: string;
  email?: string;
  phone?: string;
  serviceRequired?: string;
  message?: string;
  sourcePage?: string;
}

interface StoredEnquiry {
  referenceId: string;
  fullName: string;
  email: string;
  phone: string;
  serviceRequired: string;
  message: string;
  sourcePage: string;
  submittedAt: string;
  emailDispatched: boolean;
}

const DATA_DIR = path.join(process.cwd(), "data");
const ENQUIRIES_FILE = path.join(DATA_DIR, "enquiries.json");

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

async function trySendEmail(record: StoredEnquiry): Promise<boolean> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.ENQUIRY_TO_EMAIL || "info@webnestlegalsolutions.com";

  if (!host || !user || !pass) {
    return false;
  }

  const port = Number(process.env.SMTP_PORT || "587");
  const secure = process.env.SMTP_SECURE === "true";

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"WebNest Legal Solutions Website" <${user}>`,
    to,
    replyTo: record.email,
    subject: `[${record.referenceId}] New Enquiry: ${record.serviceRequired}`,
    text: [
      `Reference ID: ${record.referenceId}`,
      `Full Name: ${record.fullName}`,
      `Email: ${record.email}`,
      `Phone: ${record.phone}`,
      `Service Required: ${record.serviceRequired}`,
      `Source Page: ${record.sourcePage}`,
      `Submitted At: ${record.submittedAt}`,
      ``,
      `Message:`,
      record.message || "(No additional message provided)",
    ].join("\n"),
  });

  return true;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as EnquiryPayload;

    const fullName = (body.fullName ?? "").trim();
    const email = (body.email ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const serviceRequired = (body.serviceRequired ?? "").trim();
    const message = (body.message ?? "").trim().slice(0, 2000);
    const sourcePage = (body.sourcePage ?? "Website").trim().slice(0, 120);

    if (fullName.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your full name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!isValidPhone(phone)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please enter a valid phone number with at least 10 digits.",
        },
        { status: 400 }
      );
    }

    if (!serviceRequired) {
      return NextResponse.json(
        { ok: false, error: "Please select the service you require." },
        { status: 400 }
      );
    }

    const now = new Date();
    const dateStamp = now.toISOString().slice(0, 10).replace(/-/g, "");
    const randomCode = crypto.randomBytes(2).toString("hex").toUpperCase();
    const referenceId = `WN-${dateStamp}-${randomCode}`;

    const record: StoredEnquiry = {
      referenceId,
      fullName,
      email,
      phone,
      serviceRequired,
      message,
      sourcePage,
      submittedAt: now.toISOString(),
      emailDispatched: false,
    };

    try {
      record.emailDispatched = await trySendEmail(record);
    } catch (mailError) {
      console.error("SMTP dispatch warning:", mailError);
      record.emailDispatched = false;
    }

    await fs.mkdir(DATA_DIR, { recursive: true });

    let existing: StoredEnquiry[] = [];
    try {
      const raw = await fs.readFile(ENQUIRIES_FILE, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed as StoredEnquiry[];
      }
    } catch {
      existing = [];
    }

    existing.push(record);
    await fs.writeFile(ENQUIRIES_FILE, JSON.stringify(existing, null, 2), "utf8");

    return NextResponse.json(
      {
        ok: true,
        referenceId: record.referenceId,
        emailDispatched: record.emailDispatched,
        message:
          "Thank you. Your enquiry has been recorded and our WebNest Legal Solutions advisor will reach out to you shortly.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Enquiry API error:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to process your enquiry right now. Please try again or call 062916 87255.",
      },
      { status: 500 }
    );
  }
}
