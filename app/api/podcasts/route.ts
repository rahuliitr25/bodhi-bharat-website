import { podcasts } from "../_data"

export async function GET() {
  return Response.json({ data: podcasts })
}
