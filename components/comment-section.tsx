"use client"

import type React from "react"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { articlesApi } from "@/lib/api"
import type { Comment } from "@/lib/types"

interface CommentSectionProps {
  articleId: number
  comments: Comment[]
  usingMockData?: boolean
}

export function CommentSection({ articleId, comments: initialComments, usingMockData = false }: CommentSectionProps) {
  const [comments, setComments] = useState(initialComments)
  const [newComment, setNewComment] = useState("")
  const [authorName, setAuthorName] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim() || !authorName.trim()) return

    setIsSubmitting(true)
    setError("")

    try {
      if (usingMockData) {
        // Simulate adding comment in demo mode
        const mockComment: Comment = {
          id: Date.now(),
          commentText: newComment,
          commentDate: new Date().toISOString().split("T")[0],
          authorName,
        }
        setComments((prev) => [...prev, mockComment])
      } else {
        const comment = await articlesApi.addComment(articleId, {
          commentText: newComment,
          authorName,
        })
        setComments((prev) => [...prev, comment])
      }

      // Reset form
      setNewComment("")
      setAuthorName("")
    } catch (err) {
      console.error("Failed to submit comment:", err)
      setError("Falha ao enviar comentário. Tente novamente.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="border-t border-secondary pt-12">
      <h2 className="text-3xl font-serif font-bold text-text-primary mb-8">Comentários ({comments.length})</h2>

      {/* Existing Comments */}
      <div className="space-y-6 mb-12">
        {comments.length === 0 ? (
          <p className="text-text-secondary text-center py-8">Seja o primeiro a comentar sobre este mistério...</p>
        ) : (
          comments.map((comment) => (
            <Card key={comment.id} className="bg-primary border-secondary">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-medium text-text-primary">{comment.authorName}</CardTitle>
                  <time className="text-sm text-text-secondary">
                    {new Date(comment.commentDate).toLocaleDateString("pt-BR")}
                  </time>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-text-primary leading-relaxed">{comment.commentText}</p>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Comment Form */}
      <Card className="bg-primary border-secondary">
        <CardHeader>
          <CardTitle className="text-xl font-serif text-text-primary">Deixe seu comentário</CardTitle>
          {usingMockData && (
            <p className="text-sm text-accent-purple">Modo demo: comentários serão simulados localmente</p>
          )}
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Error Message */}
            {error && (
              <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm">
                {error}
              </div>
            )}

            <div>
              <Input
                placeholder="Seu nome"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="bg-secondary border-secondary text-text-primary placeholder:text-text-secondary"
                required
              />
            </div>
            <div>
              <Textarea
                placeholder="O que você achou deste mistério? Compartilhe suas teorias..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="bg-secondary border-secondary text-text-primary placeholder:text-text-secondary min-h-[120px] resize-none"
                required
              />
            </div>
            <Button
              type="submit"
              disabled={isSubmitting || !newComment.trim() || !authorName.trim()}
              className="gradient-button hover:opacity-90 transition-opacity rounded-full px-8"
            >
              {isSubmitting ? "Publicando..." : "Publicar Comentário"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </section>
  )
}
