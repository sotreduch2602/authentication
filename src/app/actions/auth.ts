"use server";

import {
  SignupFormSchema,
  LoginFormSchema,
  FormState,
} from "@/app/lib/definitions";
import { db } from "@/app/lib/db";
import { users } from "@/app/lib/schema";
import bcrypt from "bcryptjs";
import { createSession } from "../lib/session";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";

export async function signup(state: FormState, formData: FormData) {
  // Validate form fields
  const validatedFields = SignupFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  // If any form fields are invalid, return early
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  // Call the provider or db to create a user...
  //TODO 1. Validate form fields
  const { name, email, password } = validatedFields.data;
  //TODO 2. Prepare data for insertion into database
  const hashedPassword = await bcrypt.hash(password, 10);
  //TODO 3. Hash the user's password before storing it
  const data = await db
    .insert(users)
    .values({
      name,
      email,
      password: hashedPassword,
    })
    .returning({ id: users.id });

  const user = data[0];

  if (!user) {
    return {
      message: "An error occurred while creating your account.",
    };
  }

  //TODO 4. Redirect user to login page (no auto-login)
  redirect("/login");
}

export async function login(state: FormState, formData: FormData) {
  // Validate form fields
  const validatedFields = LoginFormSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  // If any form fields are invalid, return early
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { email, password } = validatedFields.data;

  // Find user by email
  const data = await db
    .select({
      id: users.id,
      email: users.email,
      password: users.password,
    })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  const user = data[0];

  if (!user) {
    return {
      message: "Invalid email or password.",
    };
  }

  // Verify password
  const passwordMatch = await bcrypt.compare(password, user.password);

  if (!passwordMatch) {
    return {
      message: "Invalid email or password.",
    };
  }

  // Create user session
  await createSession(user.id);

  // Redirect to dashboard
  redirect("/dashboard");
}
