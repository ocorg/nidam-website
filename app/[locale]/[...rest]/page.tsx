import { notFound } from 'next/navigation';

// Any unknown path under a language (e.g. /fr/old-page) shows the translated 404 page.
export default function CatchAll() {
  notFound();
}
