import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Article } from "@/lib/types"

interface ArticleCardProps {
  article: Article
}

export function ArticleCard({ article }: ArticleCardProps) {
  const snippet = article.content.length > 150 ? article.content.substring(0, 150) + "..." : article.content

  return (
    <Card className="bg-primary border-secondary hover:scale-[1.02] transition-all duration-300 card-glow">
      <CardHeader>
        <CardTitle className="font-serif text-xl text-text-primary line-clamp-2">{article.title}</CardTitle>
        <div className="flex items-center space-x-4 text-sm text-text-secondary">
          <span>Por {article.authorName}</span>
          <span>•</span>
          <span>{new Date(article.publishDate).toLocaleDateString("pt-BR")}</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-text-secondary leading-relaxed line-clamp-3">{snippet}</p>
        <Button
          asChild
          variant="ghost"
          className="text-accent-purple hover:text-accent-blue transition-colors p-0 h-auto font-medium"
        >
          <Link href={`/articles/${article.id}`}>Ler Mais →</Link>
        </Button>
      </CardContent>
    </Card>
  )
}
