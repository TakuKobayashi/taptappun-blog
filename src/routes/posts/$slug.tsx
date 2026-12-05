import { createFileRoute, notFound } from '@tanstack/react-router';
import { createServerOnlyFn } from '@tanstack/react-start';
import Container from '../../components/container';
import Header from '../../components/header';
import Layout from '../../components/layout';
import PostBody from '../../components/post-body';
import PostHeader from '../../components/post-header';
import type Post from '../../interfaces/post';
import { getRenderedPost } from '../../lib/posts.server';

const loadPost = createServerOnlyFn(getRenderedPost);

export const Route = createFileRoute('/posts/$slug')({
  loader: async ({ params }): Promise<Post> => {
    const post = await loadPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData: post }) => {
    if (!post) return {};
    return {
      meta: [
        { title: `${post.title} | Taku Kobayashi Blog` },
        { name: 'description', content: post.excerpt },
        ...(post.ogImage.url ? [{ property: 'og:image', content: post.ogImage.url }] : []),
      ],
    };
  },
  component: BlogPost,
});

function BlogPost() {
  const post = Route.useLoaderData();
  return (
    <Layout>
      <Container>
        <Header />
        <article className="mb-32">
          <PostHeader {...post} />
          <PostBody content={post.content} />
        </article>
      </Container>
    </Layout>
  );
}
