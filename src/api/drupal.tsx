export async function getArticles(url?: string) {
    const response = await fetch( url ?? "https://proctors-test-site.ddev.site/jsonapi/node/article");

    if(!response.ok) {
        throw new Error('Failed');
    }

    return response.json();
}