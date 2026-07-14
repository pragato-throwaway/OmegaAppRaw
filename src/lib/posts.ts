import fs from "fs/promises";
import path from "path";
import matter from "gray-matter";

const POSTS_DIR = path.join(process.cwd(), "content/posts");

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  published: boolean;
}

export async function getAllPosts(): Promise<PostMeta[]> {
  const files = await fs.readdir(POSTS_DIR);
  const posts: PostMeta[] = [];

  for (const file of files) {
    if (!file.endsWith(".mdx")) continue;

    const raw = await fs.readFile(path.join(POSTS_DIR, file), "utf-8");
    const { data } = matter(raw);

    if (!data.published) continue;

    posts.push({
      slug: file.replace(/\.mdx$/, ""),
      title: data.title,
      date: data.date,
      excerpt: data.excerpt ?? "",
      published: data.published,
    });
  }

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export async function getPostBySlug(slug: string) {
  const filePath = path.join(POSTS_DIR, `${slug}.mdx`);
  const raw = await fs.readFile(filePath, "utf-8");
  const { data, content } = matter(raw);

  return {
    meta: {
      slug,
      title: data.title,
      date: data.date,
      excerpt: data.excerpt ?? "",
      published: data.published,
    } as PostMeta,
    content,
  };
}
