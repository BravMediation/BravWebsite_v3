"use server";

import { z } from "zod";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { SERVICE_ERROR } from "@/lib/messages";

const schema = z
  .object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    username: z
      .string()
      .min(3, "Username must be at least 3 characters")
      .max(30)
      .regex(/^[a-zA-Z0-9_-]+$/, "Username can only contain letters, numbers, _ or -"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type SignupState = {
  errors?: Partial<Record<string, string[]>>;
  formError?: string;
  success?: boolean;
};

export async function signup(_prev: SignupState, formData: FormData): Promise<SignupState> {
  const parsed = schema.safeParse({
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    username: formData.get("username"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  const { firstName, lastName, username, email, password } = parsed.data;

  try {
    const existing = await prisma.user.findFirst({
      where: { OR: [{ email }, { username }] },
      select: { email: true, username: true },
    });

    if (existing) {
      if (existing.email === email) {
        return { errors: { email: ["An account with this email already exists"] } };
      }
      return { errors: { username: ["Username is already taken"] } };
    }

    const individualRole = await prisma.role.findUnique({ where: { name: "INDIVIDUAL" } });
    if (!individualRole) {
      console.error("Signup failed: INDIVIDUAL role is missing. Run the database seed.");
      return { formError: SERVICE_ERROR };
    }

    const hashed = await bcrypt.hash(password, 12);

    await prisma.user.create({
      data: { firstName, lastName, username, email, password: hashed, roleId: individualRole.id },
    });

    return { success: true };
  } catch (error) {
    console.error("Signup failed:", error);
    return { formError: SERVICE_ERROR };
  }
}
