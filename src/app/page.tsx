import Link from "next/link";
import { listPosts } from "@/lib/posts";
import { createPostAction, deletePostAction } from "@/app/posts/actions";

export default async function Home() {
  const posts = await listPosts();

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950">
      <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
        <header className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">掲示板</h1>
            <p className="mt-1 text-sm text-zinc-600">
              シンプルな投稿/閲覧/削除（JSONファイル保存）
            </p>
          </div>
          <div className="text-xs text-zinc-500">
            件数:{" "}
            <span className="font-medium text-zinc-700">{posts.length}</span>
          </div>
        </header>

        <section className="mt-8 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm sm:p-6">
          <h2 className="text-sm font-semibold text-zinc-900">新規投稿</h2>
          <form action={createPostAction} className="mt-4 space-y-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-medium text-zinc-700">
                  タイトル
                </span>
                <input
                  name="title"
                  required
                  maxLength={80}
                  className="mt-1 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-zinc-400"
                  placeholder="例: はじめまして"
                />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-zinc-700">
                  名前（任意）
                </span>
                <input
                  name="author"
                  maxLength={30}
                  className="mt-1 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-zinc-400"
                  placeholder="例: 名無しさん"
                />
              </label>
            </div>
            <label className="block">
              <span className="text-xs font-medium text-zinc-700">本文</span>
              <textarea
                name="body"
                required
                maxLength={2000}
                rows={5}
                className="mt-1 w-full resize-y rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-zinc-400"
                placeholder="本文を入力…"
              />
            </label>
            <div className="flex items-center justify-end">
              <button
                type="submit"
                className="inline-flex h-10 items-center justify-center rounded-xl bg-zinc-900 px-4 text-sm font-medium text-white hover:bg-zinc-800"
              >
                投稿する
              </button>
            </div>
          </form>
        </section>

        <section className="mt-8">
          <h2 className="text-sm font-semibold text-zinc-900">投稿一覧</h2>

          {posts.length === 0 ? (
            <div className="mt-3 rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-sm text-zinc-600">
              まだ投稿がありません。上のフォームから投稿してみてください。
            </div>
          ) : (
            <ul className="mt-3 space-y-3">
              {posts.map((p) => (
                <li
                  key={p.id}
                  className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <Link
                        href={`/posts/${p.id}`}
                        className="block truncate text-base font-semibold text-zinc-950 hover:underline"
                      >
                        {p.title}
                      </Link>
                      <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-zinc-600">
                        <span>
                          {new Date(p.createdAt).toLocaleString("ja-JP")}
                        </span>
                        <span className="text-zinc-400">/</span>
                        <span>{p.author ?? "匿名"}</span>
                      </div>
                    </div>

                    <form action={deletePostAction}>
                      <input type="hidden" name="id" value={p.id} />
                      <button
                        type="submit"
                        className="inline-flex h-9 items-center justify-center rounded-xl border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
                      >
                        削除
                      </button>
                    </form>
                  </div>

                  <p className="mt-3 line-clamp-3 whitespace-pre-wrap text-sm text-zinc-700">
                    {p.body}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
