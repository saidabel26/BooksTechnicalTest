import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BookService } from '../../../services/book.service';
import { Book } from '../../../models/book.model';

@Component({
  selector: 'app-book-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './book-list.html'
})
export class BookList implements OnInit {
  books: Book[] = [];
  errorMessage = '';
  loading = false;

  constructor(
    private bookService: BookService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.loading = true;
    this.errorMessage = '';

    this.bookService.getAll().subscribe({
      next: (data) => {
        this.books = data;
        this.loading = false;
        this.cd.detectChanges();
      },
      error: (err) => {
        this.errorMessage = `Error al cargar libros. Status: ${err.status}`;
        this.loading = false;
        this.cd.detectChanges();
      }
    });
  }

  deleteBook(id: number): void {
    if (!confirm('¿Seguro que deseas eliminar este libro?')) return;

    this.bookService.delete(id).subscribe({
      next: () => {
        this.books = this.books.filter(b => b.id !== id);
        this.cd.detectChanges();
      },
      error: (err) => {
        this.errorMessage = `Error al eliminar libro. Status: ${err.status}`;
        this.cd.detectChanges();
      }
    });
  }
}
