import type { Article } from '../../types/article';
type ArticleListProps = {
  articles: Article[];
};
export function ArticleList({ articles }: ArticleListProps) {
  return (
    <ul>
      {articles.map((article) => (
        <li key={article.objectID}>
          <a href={article.url} target="_blank" rel="noopener noreferrer">
            {article.title}
          </a>
        </li>
      ))}
    </ul>
  );
}
