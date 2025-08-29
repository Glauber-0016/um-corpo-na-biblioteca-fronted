export interface Article {
  id: number
  title: string
  content: string
  publishDate: string
  authorName: string
}

export interface Page<T> {
  content: T[]
}

export interface Comment {
  id: number
  commentText: string
  commentDate: string
  authorName: string
}

export interface User {
  id: number;
  nome: string;
  email: string;
}