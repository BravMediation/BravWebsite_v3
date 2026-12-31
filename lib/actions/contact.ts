"use server";

import { Resend } from "resend";
import { z } from "zod";
import { contactTopicKeys, contactTopics } from "@/lib/content/contactTopics";
import { SERVICE_ERROR } from "@/lib/messages";
import { prisma } from "@/lib/prisma";

const MAX_PER_HOUR = 3;

const schema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your name")
    .max(100, "Please use 100 characters or fewer")
    .regex(/^[^\r\n]*$/, "Please keep your name on one line"),
  email: z.string().trim().toLowerCase().max(254, "Please enter a valid email address").email("Please enter a valid email address"),
  topic: z.enum(contactTopicKeys, "Please select a topic"),
  message: z.string().trim().min(1, "Please enter a message").max(5000, "Please use 5,000 characters or fewer"),
});

type Message = z.infer<typeof schema>;
type Field = keyof Message;

export type ContactState = {
  errors?: Partial<Record<Field, string[]>>;
  formError?: string;
  success?: boolean;
  /** What the person typed, so an error never costs them their message. */
  values?: Record<Field, string>;
};

async function save(message: Message) {
  try {
    return await prisma.contactMessage.create({ data: message, select: { id: true } });
  } catch (error) {
    console.error("Contact message not saved:", error);
    return null;
  }
}

async function sendEmail({ name, email, topic, message }: Message) {
  try {
    const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: `Brāv Website <${process.env.RESEND_FROM_EMAIL}>`,
      to: process.env.CONTACT_TO_EMAIL || "info@brav.org",
      replyTo: email,
      subject: `${contactTopics[topic]}: message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nTopic: ${contactTopics[topic]}\n\n${message}`,
    });
    if (error) throw error;
    return true;
  } catch (error) {
    console.error("Contact email not sent:", error);
    return false;
  }
}

export async function sendContactMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const text = (name: string) => String(formData.get(name) ?? "");
  const values = { name: text("name"), email: text("email"), topic: text("topic"), message: text("message") };

  // People never see this field, so only bots fill it in. Don't tell them it failed.
  if (text("website")) return { success: true };

  const parsed = schema.safeParse(values);
  if (!parsed.success) return { errors: z.flattenError(parsed.error).fieldErrors, values };

  try {
    const recent = await prisma.contactMessage.count({
      where: { email: parsed.data.email, createdAt: { gte: new Date(Date.now() - 60 * 60 * 1000) } },
    });
    if (recent >= MAX_PER_HOUR) {
      return { formError: "You've sent several messages in the last hour. Please try again later.", values };
    }
  } catch (error) {
    console.error("Contact limit not checked:", error);
  }

  const saved = await save(parsed.data);
  const emailed = await sendEmail(parsed.data);
  if (!saved && !emailed) return { formError: SERVICE_ERROR, values };

  if (saved && emailed) {
    await prisma.contactMessage
      .update({ where: { id: saved.id }, data: { emailedAt: new Date() } })
      .catch((error) => console.error("Contact message not marked as emailed:", error));
  }
  return { success: true };
}
