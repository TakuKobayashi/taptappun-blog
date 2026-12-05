import { createFileRoute } from '@tanstack/react-router';
import { createServerOnlyFn } from '@tanstack/react-start';
import Container from '../components/container';
import HeroPost from '../components/hero-post';
import Intro from '../components/intro';
import Layout from '../components/layout';
import MoreStories from '../components/more-stories';
import { getPostSummaries } from '../lib/posts.server';

const loadPosts = createServerOnlyFn(getPostSummaries);

export const Route = createFileRoute('/')({
  loader: () => loadPosts(),
  head: () => ({
    meta: [{ title: 'Taku Kobayashi | Blog' }, { name: 'description', content: 'Taku Kobayashi の個人ブログ' }],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  const [heroPost, ...morePosts] = Route.useLoaderData();
  return (
    <Layout>
      <Container>
        <Intro />
        {heroPost && <HeroPost {...heroPost} />}
        {morePosts.length > 0 && <MoreStories posts={morePosts} />}
      </Container>
    </Layout>
  );
}
