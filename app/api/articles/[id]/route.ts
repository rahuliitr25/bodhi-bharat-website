import { articles } from "../../_data"

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const article = articles.find((a) => a.id === params.id)
  if (!article) {
    return new Response(JSON.stringify({ error: "Not found" }), {
      status: 404,
      headers: { "content-type": "application/json" },
    })
  }
  return Response.json({ data: article })
}
