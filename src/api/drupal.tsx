
export async function getArticles(url?: string) {
  const response = await fetch(url ?? "/jsonapi/node/article");
  if (!response.ok) throw new Error("Failed to fetch articles");
  return response.json();
}

export async function getArticleById(id: string) {
  const response = await fetch(`/jsonapi/node/article/${id}`);
  if (!response.ok) throw new Error("Failed to fetch article");
  return response.json();
}