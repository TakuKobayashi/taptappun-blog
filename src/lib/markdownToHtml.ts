import { remark } from 'remark';
import html from 'remark-html';

export default async function markdownToHtml(markdown: string) {
  const result = await remark().use(html).process(markdown);
  return result
    .toString()
    .replace(
      /<p><a href="https:\/\/www\.google\.com\/maps\/search\/\?api=1(?:&amp;|&#x26;|&#38;|&)query=((?:%[\da-f]{2}|[\w.~+-])+)">Google マップで見る<\/a><\/p>/gi,
      (link, query: string) =>
        `<iframe title="訪問エリアのGoogleマップ" src="https://maps.google.com/maps?q=${query}&amp;output=embed" width="100%" height="360" style="border:0" loading="lazy" allowfullscreen></iframe>\n${link}`,
    );
}
