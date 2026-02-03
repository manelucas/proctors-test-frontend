import { useEffect, useState } from "react";
import { getArticles } from "../../api/drupal";
import { Link } from "react-router-dom";

export interface ArticleList {
  id: string;
  title: string;
  summary: string;
  readTime: number;
}

export function List() {
  const [articles, setArticles] = useState<ArticleList[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(5);

  useEffect(() => {
    getArticles()
      .then((data) => {
        const mapped = data.data.map((item: any) => ({
          id: item.id,
          title: item.attributes.title ?? "",
          summary: item.attributes.body?.summary || "No summary available",
          readTime: Number(item.attributes.field_read_time ?? 0),
        }));
        setArticles(mapped);
      })
      .catch((err) => console.error(err));
  }, []);

  if (articles.length === 0) return <p>Loading articles...</p>;

  const totalPages = Math.ceil(articles.length / perPage);
  const startIndex = (currentPage - 1) * perPage;
  const currentArticles = articles.slice(startIndex, startIndex + perPage);

  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const nextPage = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const handlePerPageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  const truncateWords = (text: string, maxWords: number) => {
    const words = text.split(/\s+/);
    return words.length > maxWords ? words.slice(0, maxWords).join(" ") + "..." : text;
  };

  return (
    <div className="section-container">
      <h1>Articles</h1>

      <div className="table-responsive">
        <table className="articles-table">
          <thead>
            <tr>
              <th className="title-col">Title</th>
              <th className="summary-col">Summary</th>
              <th className="readtime-col">Read Time</th>
            </tr>
          </thead>
          <tbody>
            {currentArticles.map((article) => (
              <tr key={article.id}>
                <td className="title-col">
                  <Link to={`/article/${article.id}`}>{article.title}</Link>
                </td>
                <td className="summary-col">
                  <div
                    className="article-summary"
                    dangerouslySetInnerHTML={{ __html: truncateWords(article.summary, 20) }}
                  />
                </td>
                <td className="readtime-col">{article.readTime} min</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="per-page-container">
        <label>
          Articles per page:
          <select value={perPage} className="per-page-select" onChange={handlePerPageChange}>
            <option value={2}>2</option>
            <option value={5}>5</option>
            <option value={10}>10</option>
          </select>
        </label>
      </div>

      <div className="buttons-container">
        <button className="pagination-buttons" onClick={prevPage} disabled={currentPage === 1}>
          Previous
        </button>
        <span>Page {currentPage} of {totalPages}</span>
        <button className="pagination-buttons" onClick={nextPage} disabled={currentPage === totalPages}>
          Next
        </button>
      </div>
    </div>
  );
}