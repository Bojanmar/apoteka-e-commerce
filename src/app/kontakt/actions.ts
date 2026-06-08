"use server";

import { redirect } from "next/navigation";
import { sendContactEmail } from "@/lib/order-email";

export async function sendContactMessage(formData: FormData) {
  if (String(formData.get("website") ?? "").trim()) redirect("/kontakt?sent=1");

  const name = sanitize(formData.get("name"), 120);
  const email = sanitize(formData.get("email"), 160);
  const text = sanitize(formData.get("message"), 3000);

  if (!name || !email || !text || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    redirect("/kontakt?error=validation");
  }

  try {
    await sendContactEmail({ name, email, text });
  } catch (error) {
    console.error("Failed to send contact email", error);
    redirect("/kontakt?error=sending");
  }

  redirect("/kontakt?sent=1");
}

function sanitize(value: FormDataEntryValue | null, maxLength: number) {
  return String(value ?? "").trim().slice(0, maxLength);
}
