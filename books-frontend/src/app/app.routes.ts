import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'books', pathMatch: 'full' },
  {
    path: 'books',
    loadComponent: () =>
      import('./pages/books/book-list/book-list').then(m => m.BookList)
  },
  {
    path: 'books/search',
    loadComponent: () =>
      import('./pages/books/book-search/book-search').then(m => m.BookSearch)
  },
  {
    path: 'books/new',
    loadComponent: () =>
      import('./pages/books/book-form/book-form').then(m => m.BookForm)
  },
  {
    path: 'books/:id/edit',
    loadComponent: () =>
      import('./pages/books/book-form/book-form').then(m => m.BookForm)
  },
  {
    path: 'books/:id',
    loadComponent: () =>
      import('./pages/books/book-detail/book-detail').then(m => m.BookDetail)
  }
];
