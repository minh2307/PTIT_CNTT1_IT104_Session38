import { createAsyncThunk } from "@reduxjs/toolkit";
import bookBasheURL from "./index.api";
import type { BookType } from "../types/book.type";

export const getAllBook = createAsyncThunk("book/getAllBook", async () => {
  const respone = await bookBasheURL.get("/books");
  return respone.data;
});

export const addBook = createAsyncThunk(
  "book/addBook",
  async (book: BookType) => {
    const respone = await bookBasheURL.post("/books", book);
    return respone.data;
  }
);

export const deleteBook = createAsyncThunk(
  "book/deleteBook",
  async (id: string) => {
    await bookBasheURL.delete(`/books/${id}`);
    return id;
  }
);

export const updatebook = createAsyncThunk<BookType, BookType>(
  "books/updateBook",
  async (book: BookType) => {
    const respone = await bookBasheURL.put(`/books/${book.id}`, book);
    return respone.data;
  }
);
