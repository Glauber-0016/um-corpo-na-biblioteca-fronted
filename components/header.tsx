import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-secondary/50 backdrop-blur-md bg-background/80">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <h1 className="text-2xl font-serif font-bold gradient-text">Um Corpo na Biblioteca</h1>
        </Link>

        <nav className="hidden md:flex items-center space-x-6">
          <Link href="/autores" className="text-text-secondary hover:text-text-primary transition-colors">
            Autores
          </Link>
          <Link href="/livros" className="text-text-secondary hover:text-text-primary transition-colors">
            Livros
          </Link>
          <Button asChild className="gradient-button hover:opacity-90 transition-opacity rounded-full">
            <Link href="/login">Login</Link>
          </Button>
        </nav>
      </div>
    </header>
  )
}
