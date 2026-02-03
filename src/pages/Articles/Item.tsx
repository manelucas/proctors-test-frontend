import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getArticleById } from "../../api/drupal";
import { format } from "date-fns";

export interface ArticleItem {
  id: string;
  title: string;
  body: string;
  readTime: number;
  created: string;
}

export function Item() {
  const { id } = useParams<{ id: string }>();
  const [article, setArticle] = useState<ArticleItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    getArticleById(id)
      .then((data) => {
        const item = data.data; // single object

        const itemData: ArticleItem = {
          id: item.id,
          title: item.attributes?.title || "",
          body: item.attributes?.body?.value || "",
          readTime: Number(item.attributes?.field_read_time || 0),
          created: item.attributes?.created || "",
        };

        setArticle(itemData);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading article...</p>;
  if (!article) return <p>Article not found.</p>;

  return (
    <div className="section-container">
      <Link to="/" className="align-self">Back to articles</Link>

      <h1>{article.title}</h1>
      <p>{format(new Date(article.created), "MMMM d, yyyy")}</p>
      <hr />
      <div className="article-summary" dangerouslySetInnerHTML={{ __html: article.body }} />
    </div>
  );
}