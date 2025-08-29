import type { Article, Page, Comment, User } from "./types"

const API_BASE_URL = "http://localhost:8080/api"

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public statusText: string,
  ) {
    super(message)
    this.name = "ApiError"
  }
}

async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`

  try {
    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    })

    if (!response.ok) {
      const errorBody = await response.json().catch(() => ({ message: response.statusText }));
      const errorMessage = errorBody.message || JSON.stringify(errorBody);
      throw new ApiError(`API request failed: ${errorMessage}`, response.status, response.statusText)
    }
    
    if (response.status === 204) {
      return {} as T;
    }

    return response.json()
  } catch (error) {
    if (error instanceof TypeError && error.message.includes("fetch")) {
      throw new ApiError(
        "Não foi possível conectar ao servidor. Verifique se o backend está rodando em http://localhost:8080",
        0,
        "Network Error",
      )
    }
    throw error
  }
}

export const articlesApi = {
  getArticles: async (sort = "publishDate,desc"): Promise<Page<Article>> => {
    return apiRequest<Page<Article>>(`/articles?sort=${sort}`)
  },
  getArticle: async (id: number): Promise<Article> => {
    return apiRequest<Article>(`/articles/${id}`)
  },
  getArticleComments: async (id: number): Promise<Comment[]> => {
    return apiRequest<Comment[]>(`/articles/${id}/comments`)
  },
  addComment: async (commentData: { commentText: string; userId: number; articleId: number }): Promise<Comment> => {
    return apiRequest<Comment>(`/comments`, {
      method: "POST",
      body: JSON.stringify(commentData),
    })
  },
}

export const authApi = {
  /**
   * Loga um usuário existente.
   */
  login: async (credentials: { email: string; senha: string }): Promise<{ token: string }> => {

    return apiRequest<{ token: string }>("/users/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    })
  },
  /**
   * Registra um novo usuário.
   */
  register: async (userData: { nome: string; email: string; senha: string }): Promise<User> => {

    return apiRequest<User>("/users", {
      method: "POST",
      body: JSON.stringify(userData),
    })
  },
}