import Container from './container';
import { BLOG_SOURCE_URL } from '../lib/constants';

export default function Alert() {
  return (
    <div className="border-b bg-neutral-50 border-neutral-200">
      <Container>
        <div className="py-2 text-center text-sm">
          The source code for this blog is{' '}
          <a href={BLOG_SOURCE_URL} className="underline hover:text-blue-600 duration-200 transition-colors">
            available on GitHub
          </a>
          .
        </div>
      </Container>
    </div>
  );
}
