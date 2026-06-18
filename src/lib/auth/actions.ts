"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";

export async function signIn(
  _prevState: { error?: string } | undefined,
  formData: FormData,
) {
  const supabase = await createServerClient();

  const { error } = await supabase.auth.signInWithPassword({
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/", "layout");
  redirect("/proposals");
}

export async function signUp(
  _prevState: { error?: string } | undefined,
  formData: FormData,
) {
  const supabase = await createServerClient();

  const { error, data } = await supabase.auth.signUp({
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/", "layout");

  if (!data.session) {
    redirect("/login?verified=required");
  }

  redirect("/proposals");
}

export async function signOut() {
  const supabase = await createServerClient();
  await supabase.auth.signOut();

  revalidatePath("/", "layout");
  redirect("/login");
}
