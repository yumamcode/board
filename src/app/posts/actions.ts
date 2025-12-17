"use server";

import { createPost, deletePost } from "@/lib/posts";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createPostAction(formData: FormData) {
  const title = String(formData.get("title") ?? "");
  const body = String(formData.get("body") ?? "");
  const authorRaw = formData.get("author");
  const author = authorRaw == null ? null : String(authorRaw);

  const post = await createPost({ title, body, author });
  revalidatePath("/");
  redirect(`/posts/${post.id}`);
}

export async function deletePostAction(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await deletePost(id);
  revalidatePath("/");
}


