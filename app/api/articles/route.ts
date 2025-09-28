import { articles } from "../_data"

export async function GET() {
  // Return only summary data for listing
  return Response.json({
    data: articles.map(({ id, title, description, publishedAt }) => ({
      id,
      title,
      description,
      publishedAt,
    })),
  })
}
