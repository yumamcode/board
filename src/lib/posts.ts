import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

export type Post = {
  id: string;
  title: string;
  body: string;
  author: string | null;
  createdAt: string; // ISO
};

const DATA_DIR = path.join(process.cwd(), "data");
const POSTS_FILE = path.join(DATA_DIR, "posts.json");

async function ensureStore(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(POSTS_FILE);
  } catch {
    await fs.writeFile(POSTS_FILE, JSON.stringify([], null, 2), "utf8");
  }
}

async function readAll(): Promise<Post[]> {
  await ensureStore();
  const raw = await fs.readFile(POSTS_FILE, "utf8");
  const parsed = JSON.parse(raw) as unknown;
  if (!Array.isArray(parsed)) return [];
  return parsed as Post[];
}

async function writeAll(posts: Post[]): Promise<void> {
  await ensureStore();
  await fs.writeFile(POSTS_FILE, JSON.stringify(posts, null, 2), "utf8");
}

export async function listPosts(): Promise<Post[]> {
  const posts = await readAll();
  return posts
    .slice()
    .sort((a, b) => (a.createdAt > b.createdAt ? -1 : a.createdAt < b.createdAt ? 1 : 0));
}

export async function getPost(id: string): Promise<Post | null> {
  const posts = await readAll();
  return posts.find((p) => p.id === id) ?? null;
}

export async function createPost(input: {
  title: string;
  body: string;
  author?: string | null;
}): Promise<Post> {
  const title = input.title.trim();
  const body = input.body.trim();
  const author =
    input.author == null || input.author.trim() === "" ? null : input.author.trim();

  if (!title) throw new Error("タイトルは必須です");
  if (!body) throw new Error("本文は必須です");

  const now = new Date().toISOString();
  const post: Post = {
    id: crypto.randomUUID(),
    title: title.slice(0, 80),
    body: body.slice(0, 2000),
    author: author ? author.slice(0, 30) : null,
    createdAt: now,
  };

  const posts = await readAll();
  posts.push(post);
  await writeAll(posts);
  return post;
}

export async function deletePost(id: string): Promise<boolean> {
  const posts = await readAll();
  const next = posts.filter((p) => p.id !== id);
  if (next.length === posts.length) return false;
  await writeAll(next);
  return true;
}


