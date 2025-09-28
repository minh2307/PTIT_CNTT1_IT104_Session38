import { createSlice } from "@reduxjs/toolkit";
import type { BookState } from "../../types/book.type";
import {
  addBook,
  deleteBook,
  getAllBook,
  updatebook,
} from "../../apis/book.api";

const initialState: BookState = {
  books: [],
  loading: false,
  error: null,
};

const bookSlice = createSlice({
  name: "book",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(getAllBook.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllBook.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.books = action.payload;
      })
      .addCase(getAllBook.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "failed call api books";
      })
      .addCase(addBook.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addBook.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.books.push(action.payload);
      })
      .addCase(addBook.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "failed call api books";
      })
      .addCase(deleteBook.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteBook.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.books = state.books.filter((e) => e.id !== action.payload);
      })
      .addCase(deleteBook.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "failed call api books";
      })
      .addCase(updatebook.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updatebook.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        const index = state.books.findIndex((e) => e.id === action.payload.id);
        if (index !== -1) {
          state.books[index] = action.payload;
        } else {
          state.error = "failed find to book";
        }
      })
      .addCase(updatebook.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "failed call api books";
      });
  },
});

export default bookSlice.reducer;
