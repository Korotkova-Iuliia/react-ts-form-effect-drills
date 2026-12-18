import type { Article } from '../types/article';
type ArticlesResponse = {
  hits: Article[];
};
export async function fetchArticles(topic: string): Promise<Article[]> {
  const params = new URLSearchParams({
    query: topic,
    tags: 'story',
  });
  const res = await fetch(`https://hn.algolia.com/api/v1/search?${params}`);
  if (!res.ok) {
    throw new Error(`${res.status}`);
  }
  const data: ArticlesResponse = await res.json();
  return data.hits;
}
