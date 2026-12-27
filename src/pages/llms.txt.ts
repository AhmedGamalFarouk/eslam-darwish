import type { APIRoute } from 'astro';
import { author, book, paths } from '../catalog';

export const GET: APIRoute = ({ site }) => {
  const url = (path: string) => site ? new URL(import.meta.env.BASE_URL + path, site).href : import.meta.env.BASE_URL + path;
  return new Response(`# ${author.en} (${author.ar})

> Official site of ${author.en}, the Egyptian author of ${book.title} (${book.transliteration}, “${book.translation}”).

- Author: ${author.en}, written ${author.ar} in Arabic
- First book: ${book.title}
- Transliteration: ${book.transliteration}
- Meaning in English: ${book.translation} (a descriptive translation, not a published English edition)
- Language of the book: Arabic
- Contact: ${author.email}

${book.synopsis.en}

${book.synopsis.ar}

## Pages

- [About ${author.en}](${url(paths.author.en)}): author profile and excerpt, in English
- [${author.ar}](${url(paths.author.ar)}): author profile and excerpt, in Arabic
- [${book.transliteration}](${url(paths.book.en)}): synopsis, parallel Arabic and English excerpt, title meaning and answers, in English
- [${book.title}](${url(paths.book.ar)}): synopsis, excerpt, title meaning and answers, in Arabic
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
