import { createFileRoute } from '@tanstack/react-router';
import NotFound from '../components/not-found';

export const Route = createFileRoute('/404')({
  head: () => ({ meta: [{ title: '404: This page could not be found.' }] }),
  component: NotFound,
});
