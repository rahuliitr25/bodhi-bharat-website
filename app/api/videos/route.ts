import { videos } from "../_data"

export async function GET() {
  return Response.json({ data: videos })
}
