"use server";

import nodemailer from "nodemailer";

type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
};

const initialState: ContactState = {
  status: "idle",
  message: "",
};

function readField(formData: FormData, field: string) {
  const value = formData.get(field);
  return typeof value === "string" ? value.trim() : "";
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>'"]/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "'": "&#39;",
        '"': "&quot;",
      })[character] ?? character,
  );
}

export async function sendEmail(
  _previousState: ContactState = initialState,
  formData: FormData,
): Promise<ContactState> {
  const name = readField(formData, "name");
  const email = readField(formData, "email");
  const message = readField(formData, "message");

  if (!name || !email || !message) {
    return {
      status: "error",
      message: "Please complete your name, email, and message.",
    };
  }

  if (name.length > 100 || email.length > 254 || message.length > 5000) {
    return {
      status: "error",
      message: "Please keep your message within the allowed length.",
    };
  }

  if (!isValidEmail(email)) {
    return {
      status: "error",
      message: "Please enter a valid email address.",
    };
  }

  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = Number(process.env.SMTP_PORT ?? 587);
  const smtpUser = process.env.SMTP_USER;
  const smtpPassword = process.env.SMTP_PASS ?? process.env.SMTP_PASSWORD;
  const contactEmail =
    process.env.CONTACT_EMAIL ?? "huzaifabashir444@gmail.com";

  if (!smtpHost || !smtpUser || !smtpPassword) {
    console.info("Contact submission received without SMTP configuration", {
      name,
      email,
      messageLength: message.length,
    });

    return {
      status: "error",
      message:
        "The contact form is not configured yet. Please email huzaifabashir444@gmail.com directly.",
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPassword,
      },
    });

    await transporter.sendMail({
      from: `Portfolio contact <${smtpUser}>`,
      to: contactEmail,
      replyTo: email,
      subject: `Portfolio inquiry from ${name}`,
      text: `${message}\n\nReply to: ${email}`,
      html: `<p>${escapeHtml(message).replace(/\n/g, "<br />")}</p><p>Reply to: ${escapeHtml(email)}</p>`,
    });

    return {
      status: "success",
      message: "Message sent. I will get back to you soon.",
    };
  } catch (error) {
    console.error("Unable to send contact submission", error);

    return {
      status: "error",
      message:
        "The message could not be sent right now. Please email me directly.",
    };
  }
}
