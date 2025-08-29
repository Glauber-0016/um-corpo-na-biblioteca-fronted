"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { authApi } from "@/lib/api"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim() || !senha.trim()) {
      setError("Por favor, preencha todos os campos.")
      return
    }

    setIsLoading(true)
    setError("")

    try {
      const response = await authApi.login({ email, senha })

      // TODO: Store token in localStorage or cookies
      if (response.token) {
        localStorage.setItem("auth_token", response.token)
      }

      // Redirect to homepage on successful login
      router.push("/")
    } catch (err) {
      console.error("Login failed:", err)
      setError("Credenciais inválidas. Tente novamente.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent-purple/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Site Title */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <h1 className="text-3xl font-serif font-bold gradient-text mb-2">Um Corpo na Biblioteca</h1>
          </Link>
          <p className="text-text-secondary">Entre para desvendar os mistérios</p>
        </div>

        {/* Login Card */}
        <Card className="bg-primary/80 backdrop-blur-sm border-secondary shadow-2xl">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-2xl font-serif text-text-primary">Login</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Error Message */}
              {error && (
                <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm">
                  {error}
                </div>
              )}

              {/* Email Field */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-text-primary font-medium">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-secondary border-secondary text-text-primary placeholder:text-text-secondary focus:border-accent-purple focus:ring-accent-purple/20"
                  required
                />
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <Label htmlFor="senha" className="text-text-primary font-medium">
                  Senha
                </Label>
                <Input
                  id="senha"
                  type="password"
                  placeholder="••••••••"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  className="bg-secondary border-secondary text-text-primary placeholder:text-text-secondary focus:border-accent-purple focus:ring-accent-purple/20"
                  required
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full gradient-button hover:opacity-90 transition-opacity rounded-full py-3 text-lg font-medium"
              >
                {isLoading ? "Entrando..." : "Entrar"}
              </Button>
            </form>

            {/* Registration Link */}
            <div className="mt-8 text-center">
              <p className="text-text-secondary">
                Não tem uma conta?{" "}
                <Link
                  href="/registro"
                  className="text-accent-purple hover:text-accent-blue transition-colors font-medium underline underline-offset-4"
                >
                  Registre-se aqui.
                </Link>
              </p>
            </div>

            {/* Additional Links */}
            <div className="mt-6 text-center">
              <Link
                href="/esqueci-senha"
                className="text-sm text-text-secondary hover:text-accent-purple transition-colors"
              >
                Esqueceu sua senha?
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Back to Home */}
        <div className="text-center mt-8">
          <Link
            href="/"
            className="text-text-secondary hover:text-text-primary transition-colors inline-flex items-center gap-2"
          >
            ← Voltar à Biblioteca
          </Link>
        </div>
      </div>
    </div>
  )
}
