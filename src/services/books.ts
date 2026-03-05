import { apiFetch } from "./api";
import type { Book } from "../types/book";

export type ListBooksParams = {
  page: number;
  size: number;
  status?: string;
  author?: string;
};

export type ListBooksResponse = {
  items: Book[];
  page: number;
  size: number;
  total: number;
};

export async function listBooks(params: ListBooksParams): Promise<ListBooksResponse> {
  const qs = new URLSearchParams();
  qs.set("page", String(params.page));
  qs.set("size", String(params.size));
  if (params.status) qs.set("status", params.status);
  if (params.author) qs.set("author", params.author);

  // ajuste o endpoint se o seu list for /books/ ou /books
  return apiFetch<ListBooksResponse>(`/books/?${qs.toString()}`, { auth: true });
}

export type BookCreatePayload = {
  title: string;
  author: string;
  status: string;
};

export type BookUpdatePayload = Partial<BookCreatePayload>;

export async function getBook(id: number): Promise<Book> {
  return apiFetch<Book>(`/books/${id}`, { auth: true });
}

export async function createBook(payload: BookCreatePayload): Promise<Book> {
  return apiFetch<Book>("/books/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    auth: true,
  });
}

export async function updateBook(id: number, payload: BookUpdatePayload): Promise<Book> {
  return apiFetch<Book>(`/books/${id}`, {
    method: "PUT", // se seu backend for PATCH, a gente troca
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    auth: true,
  });
}