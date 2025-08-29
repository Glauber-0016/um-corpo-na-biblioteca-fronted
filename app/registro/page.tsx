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

export default function RegistroPage() {
  const router = useRouter()
  const [nome, setNome] = useState("")
  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const [confirmarSenha, setConfirmarSenha] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validation
    if (!nome.trim() || !email.trim() || !senha.trim() || !confirmarSenha.trim()) {
      setError("Por favor, preencha todos os campos.")
      return
    }

    if (senha !== confirmarSenha) {
      setError("As senhas não coincidem.")
      return
    }

    if (senha.length < 6) {
      setError("A senha deve ter pelo menos 6 caracteres.")
      return
    }

    setIsLoading(true)
    setError("")

    try {
      const response = await authApi.register({ nome, email, senha })
      // TODO: Store token in localStorage or cookies
      // Adjust type assertion if needed
      const token = (response as { token?: string }).token
      if (token) {
        localStorage.setItem("auth_token", token)
      }

      // Redirect to homepage on successful registration
      router.push("/")
    } catch (err) {
      console.error("Registration failed:", err)
      setError("Erro ao criar conta. Tente novamente ou verifique se o email já está em uso.")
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
          <p className="text-text-secondary">Junte-se aos detetives literários</p>
        </div>

        {/* Registration Card */}
        <Card className="bg-primary/80 backdrop-blur-sm border-secondary shadow-2xl">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-2xl font-serif text-text-primary">Criar Conta</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Error Message */}
              {error && (
                <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm">
                  {error}
                </div>
              )}

              {/* Name Field */}
              <div className="space-y-2">
                <Label htmlFor="nome" className="text-text-primary font-medium">
                  Nome Completo
                </Label>
                <Input
                  id="nome"
                  type="text"
                  placeholder="Seu nome completo"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  className="bg-secondary border-secondary text-text-primary placeholder:text-text-secondary focus:border-accent-purple focus:ring-accent-purple/20"
                  required
                />
              </div>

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
                <p className="text-xs text-text-secondary">Mínimo de 6 caracteres</p>
              </div>

              {/* Confirm Password Field */}
              <div className="space-y-2">
                <Label htmlFor="confirmarSenha" className="text-text-primary font-medium">
                  Confirmar Senha
                </Label>
                <Input
                  id="confirmarSenha"
                  type="password"
                  placeholder="••••••••"
                  value={confirmarSenha}
                  onChange={(e) => setConfirmarSenha(e.target.value)}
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
                {isLoading ? "Criando conta..." : "Criar Conta"}
              </Button>
            </form>

            {/* Login Link */}
            <div className="mt-8 text-center">
              <p className="text-text-secondary">
                Já tem uma conta?{" "}
                <Link
                  href="/login"
                  className="text-accent-purple hover:text-accent-blue transition-colors font-medium underline underline-offset-4"
                >
                  Faça login aqui.
                </Link>
              </p>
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
