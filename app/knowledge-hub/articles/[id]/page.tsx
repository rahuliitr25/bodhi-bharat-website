import ArticleReader from "@/components/knowledge-hub/article-reader"

export default function ArticlePage({ params }: { params: { id: string } }) {
  return <ArticleReader id={params.id} />
}
