import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CommentSection } from "@/components/comment-section"
import Link from "next/link"
import { articlesApi } from "@/lib/api"
import type { Article, Comment } from "@/lib/types"

// Mock data as fallback
const mockArticles: Record<string, Article> = {
  "1": {
    id: 1,
    title: "O Mistério da Rosa Negra",
    content: `Em uma noite tempestuosa, a famosa detetive Sarah encontrou uma rosa negra sobre o corpo da vítima. Este não era um crime comum - havia pistas que levavam a uma conspiração muito maior do que imaginava.

A rosa negra era apenas o começo de uma trilha sinistra que a levaria aos cantos mais sombrios da cidade. Cada pétala parecia sussurrar segredos antigos, e o perfume doce contrastava grotescamente com o cheiro de morte que pairava no ar.

Sarah examinou cuidadosamente a cena do crime. O corpo estava posicionado de forma quase teatral, como se o assassino quisesse transmitir uma mensagem específica. As mãos da vítima estavam cruzadas sobre o peito, e entre os dedos, além da rosa, havia um pequeno cartão com uma única palavra escrita em tinta vermelha: "Primeiro".

"Primeiro?" murmurou Sarah para si mesma. "Isso significa que haverá outros?"

A investigação a levou através de becos escuros e mansões abandonadas, onde descobriu que a rosa negra era o símbolo de uma sociedade secreta que operava na cidade há décadas. Cada membro que traía os segredos da organização recebia a mesma marca - uma rosa negra como último presente antes de encontrar seu destino.

Mas Sarah estava determinada a quebrar esse ciclo de vingança e terror. Com cada pista descoberta, ela se aproximava mais da verdade, mesmo sabendo que isso a colocava diretamente na mira dos assassinos.

O mistério da rosa negra estava apenas começando, e Sarah sabia que sua própria vida dependia de desvendar todos os segredos antes que fosse tarde demais.`,
    publishDate: "2024-12-15",
    authorName: "Agatha Christie",
  },
  "2": {
    id: 2,
    title: "Assassinato na Biblioteca",
    content: `O bibliotecário foi encontrado morto entre as estantes de literatura clássica. Não havia sinais de luta, apenas um livro aberto sobre sua mesa - 'O Corvo' de Edgar Allan Poe.

O detetive Martinez sabia que este não era um crime passional, mas algo muito mais elaborado. A biblioteca estava silenciosa como sempre, mas agora o silêncio carregava um peso sinistro que fazia eco pelos corredores vazios.

O livro aberto não estava ali por acaso. A página mostrava os versos mais famosos do poema: "Nevermore". Martinez examinou as páginas com cuidado e descobriu pequenas marcações a lápis em certas palavras. Quando conectadas, formavam uma mensagem críptica que apontava para outro livro na seção de mistério.

Seguindo as pistas, Martinez descobriu que o bibliotecário havia descoberto algo sobre um roubo de manuscritos raros que acontecia há anos. Alguém estava usando a biblioteca como fachada para um esquema muito maior de tráfico de obras literárias preciosas.

Cada livro roubado era substituído por uma cópia perfeita, e apenas um especialista poderia notar a diferença. O bibliotecário, com seu conhecimento profundo da coleção, havia começado a suspeitar e estava prestes a expor toda a operação.

Mas os criminosos chegaram primeiro. A morte dele foi planejada para parecer natural - um ataque cardíaco durante o trabalho noturno. Se não fosse pela posição deliberada do livro de Poe, ninguém teria suspeitado de assassinato.

Martinez sabia que estava lidando com pessoas inteligentes e perigosas. A biblioteca, que deveria ser um santuário do conhecimento, havia se tornado o cenário de um crime perfeito.`,
    publishDate: "2024-12-10",
    authorName: "Arthur Conan Doyle",
  },
}

const mockComments: Record<string, Comment[]> = {
  "1": [
    {
      id: 1,
      commentText:
        "Que história fascinante! A atmosfera sombria está perfeita. Mal posso esperar para saber o que acontece com a detetive Sarah.",
      commentDate: "2024-12-16",
      authorName: "Maria Silva",
    },
    {
      id: 2,
      commentText:
        "O simbolismo da rosa negra é muito bem construído. Lembra-me dos clássicos do gênero noir. Excelente narrativa!",
      commentDate: "2024-12-17",
      authorName: "João Santos",
    },
  ],
  "2": [
    {
      id: 4,
      commentText:
        "A referência ao Edgar Allan Poe foi genial! A atmosfera da biblioteca como cenário do crime está perfeita.",
      commentDate: "2024-12-11",
      authorName: "Carlos Mendes",
    },
  ],
}

interface ArticlePageProps {
  params: Promise<{ id: string }>
}

async function getArticleData(
  id: number,
): Promise<{ article: Article | null; comments: Comment[]; usingMockData: boolean }> {
  try {
    const [article, comments] = await Promise.all([articlesApi.getArticle(id), articlesApi.getArticleComments(id)])
    return { article, comments, usingMockData: false }
  } catch (error) {
    console.log("API not available, using mock data for demo")
    // Fallback to mock data
    const article = mockArticles[id.toString()] || null
    const comments = mockComments[id.toString()] || []
    return { article, comments, usingMockData: true }
  }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { id } = await params
  const articleId = Number.parseInt(id, 10)

  if (isNaN(articleId)) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-serif font-bold text-text-primary mb-4">ID inválido</h1>
            <p className="text-text-secondary mb-8">O identificador do artigo não é válido.</p>
            <Link
              href="/"
              className="inline-flex items-center px-6 py-3 gradient-button text-white rounded-full hover:opacity-90 transition-opacity"
            >
              Voltar à Biblioteca
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const { article, comments, usingMockData } = await getArticleData(articleId)

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-serif font-bold text-text-primary mb-4">Artigo não encontrado</h1>
            <p className="text-text-secondary mb-8">O mistério que você procura não existe em nossa biblioteca.</p>
            <Link
              href="/"
              className="inline-flex items-center px-6 py-3 gradient-button text-white rounded-full hover:opacity-90 transition-opacity"
            >
              Voltar à Biblioteca
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Demo Notice */}
      {usingMockData && (
        <div className="bg-accent-purple/10 border-b border-accent-purple/20 py-3">
          <div className="container mx-auto px-4 text-center">
            <p className="text-accent-purple text-sm">
              <strong>Modo Demo:</strong> Usando dados fictícios. Para conectar ao backend, inicie o servidor em
              http://localhost:8080
            </p>
          </div>
        </div>
      )}

      <main className="flex-1">
        <article className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            {/* Article Header */}
            <header className="mb-12">
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-text-primary mb-6 text-balance">
                {article.title}
              </h1>

              <div className="flex items-center space-x-4 text-text-secondary border-l-4 border-accent-purple pl-6">
                <span className="text-lg">
                  Por{" "}
                  <Link
                    href={`/autores/${encodeURIComponent(article.authorName.toLowerCase().replace(/\s+/g, "-"))}`}
                    className="text-accent-purple hover:text-accent-blue transition-colors font-medium"
                  >
                    {article.authorName}
                  </Link>
                </span>
                <span className="text-accent-purple">•</span>
                <time className="text-lg">
                  {new Date(article.publishDate).toLocaleDateString("pt-BR", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
              </div>
            </header>

            {/* Article Content */}
            <div className="prose prose-lg prose-invert max-w-none mb-16">
              {article.content.split("\n\n").map((paragraph, index) => (
                <p key={index} className="text-text-primary leading-relaxed mb-6 text-lg">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Comments Section */}
            <CommentSection articleId={article.id} comments={comments} usingMockData={usingMockData} />
          </div>
        </article>
      </main>

      <Footer />
    </div>
  )
}
