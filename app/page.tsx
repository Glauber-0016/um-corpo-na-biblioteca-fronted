"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArticleCard } from "@/components/article-card"
import { articlesApi } from "@/lib/api"
import type { Article } from "@/lib/types"

// Mock data as fallback when API is not available
const mockArticles: Article[] = [
  {
    id: 1,
    title: "O Mistério da Rosa Negra",
    content:
      "Em uma noite tempestuosa, a famosa detetive Sarah encontrou uma rosa negra sobre o corpo da vítima. Este não era um crime comum - havia pistas que levavam a uma conspiração muito maior do que imaginava. A rosa negra era apenas o começo de uma trilha sinistra que a levaria aos cantos mais sombrios da cidade...",
    publishDate: "2024-12-15",
    authorName: "Agatha Christie",
  },
  {
    id: 2,
    title: "Assassinato na Biblioteca",
    content:
      "O bibliotecário foi encontrado morto entre as estantes de literatura clássica. Não havia sinais de luta, apenas um livro aberto sobre sua mesa - 'O Corvo' de Edgar Allan Poe. O detetive Martinez sabia que este não era um crime passional, mas algo muito mais elaborado. Cada pista encontrada parecia fazer parte de um jogo macabro...",
    publishDate: "2024-12-10",
    authorName: "Arthur Conan Doyle",
  },
  {
    id: 3,
    title: "O Segredo do Manuscrito Perdido",
    content:
      "Um manuscrito raro desapareceu do museu na mesma noite em que o curador foi assassinado. A única testemunha afirma ter visto uma figura encapuzada fugindo pela janela. Mas será que podemos confiar em seu testemunho? O manuscrito continha segredos que alguém estava disposto a matar para proteger...",
    publishDate: "2024-12-05",
    authorName: "Raymond Chandler",
  },
  {
    id: 4,
    title: "Morte no Expresso da Meia-Noite",
    content:
      "O trem partiu às 23:47 com doze passageiros. Quando chegou ao destino, apenas onze estavam vivos. O compartimento estava trancado por dentro, as janelas fechadas. Como o assassino conseguiu escapar? A resposta estava nos detalhes que todos ignoraram - o bilhete rasgado, o relógio parado e a estranha ausência de pegadas na neve...",
    publishDate: "2024-11-28",
    authorName: "Dashiell Hammett",
  },
  {
    id: 5,
    title: "O Enigma da Casa Vitoriana",
    content:
      "A mansão estava abandonada há décadas quando os novos proprietários encontraram o diário. As páginas revelavam uma série de mortes misteriosas que aconteceram na casa ao longo dos anos. Cada morte seguia o mesmo padrão macabro, como se alguém estivesse seguindo um ritual específico. Mas quem? E por quê?",
    publishDate: "2024-11-20",
    authorName: "Dorothy Sayers",
  },
  {
    id: 6,
    title: "Veneno e Rosas",
    content:
      "O jardim da viúva era famoso pelas rosas mais belas da cidade. Ninguém suspeitava que entre as pétalas perfumadas se escondia um dos venenos mais letais conhecidos. Quando os vizinhos começaram a morrer um por um, o detetive percebeu que a doce senhora escondia um passado sombrio e uma sede de vingança que durava décadas...",
    publishDate: "2024-11-15",
    authorName: "Patricia Highsmith",
  },
]

export default function HomePage() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [usingMockData, setUsingMockData] = useState(false)

  useEffect(() => {
    async function fetchArticles() {
      try {
        setLoading(true)
        const response = await articlesApi.getArticles("publishDate,desc")
        setArticles(response.content)
        setUsingMockData(false)
      } catch (err) {
        console.log("API not available, using mock data for demo")
        // Fallback to mock data for demo purposes
        setArticles(mockArticles)
        setUsingMockData(true)
      } finally {
        setLoading(false)
      }
    }

    fetchArticles()
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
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

        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-serif font-bold gradient-text mb-6 text-balance">
              Desvende os Segredos da Biblioteca
            </h1>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
              Mergulhe no mundo fascinante dos mistérios literários, onde cada página revela novos enigmas e cada
              história esconde segredos sombrios.
            </p>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-16 px-4">
          <div className="container mx-auto">
            <h2 className="text-3xl font-serif font-bold text-text-primary mb-12 text-center">Últimos Mistérios</h2>

            {loading ? (
              <div className="text-center py-16">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-accent-purple mb-4"></div>
                <p className="text-text-secondary">Carregando mistérios...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {articles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
