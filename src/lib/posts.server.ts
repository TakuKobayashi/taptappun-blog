import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import type Post from '../interfaces/post';
import markdownToHtml from './markdownToHtml.ts';

const postsDirectory = path.resolve('posts');
const generatedPostsDirectory = path.resolve('.content/posts');

function postFiles() {
  const files = new Map<string, string>();
  for (const directory of [postsDirectory, generatedPostsDirectory]) {
    for (const file of readdirSync(directory, { withFileTypes: true })) {
      if (file.isFile() && file.name.endsWith('.md')) {
        files.set(path.basename(file.name, '.md'), path.join(directory, file.name));
      }
    }
  }
  return files;
}

export function getPostSlugs() {
  return [...postFiles().keys()];
}

function readPost(slug: string, filename: string): Post {
  const { data, content } = matter(readFileSync(filename, 'utf8'));
  const metadata = data as Omit<Post, 'slug' | 'content'>;
  return { ...metadata, slug, content };
}

export function getPostSummaries() {
  return [...postFiles()]
    .map(([slug, filename]) => {
      const { title, date, author, coverImage, excerpt } = readPost(slug, filename);
      return { slug, title, date, author, coverImage, excerpt };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getRenderedPost(slug: string) {
  const filename = postFiles().get(slug);
  if (!filename) return;
  const post = readPost(slug, filename);
  return { ...post, content: await markdownToHtml(post.content) };
}
