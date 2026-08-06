import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BookService } from '../../../services/book.service';
import { Book } from '../../../models/book.model';

@Component({
  selector: 'app-book-form',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './book-form.html'
})
export class BookForm implements OnInit {
  isEditMode = false;
  bookId: number | null = null;

  book: Book = {
    id: 0,
    title: '',
    description: '',
    pageCount: 0,
    excerpt: '',
    publishDate: new Date().toISOString().slice(0, 16)
  };

  errorMessage = '';
  successMessage = '';
  loading = false;

  constructor(
    private bookService: BookService,
    private route: ActivatedRoute,
    private router: Router,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.isEditMode = true;
      this.bookId = Number(idParam);
      this.loading = true;

      this.bookService.getById(this.bookId).subscribe({
        next: (data) => {
          if (data.publishDate) {
            data.publishDate = new Date(data.publishDate).toISOString().slice(0, 16);
          }
          this.book = data;
          this.loading = false;
          this.cd.detectChanges();
        },
        error: (err) => {
          this.errorMessage = `Error al cargar libro. Status: ${err.status}`;
          this.loading = false;
          this.cd.detectChanges();
        }
      });
    }
  }

  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.isEditMode && this.bookId !== null) {
      this.bookService.update(this.bookId, this.book).subscribe({
        next: () => {
          this.successMessage = 'Libro actualizado correctamente.';
          this.cd.detectChanges();
          setTimeout(() => this.router.navigate(['/books']), 1200);
        },
        error: (err) => {
          this.errorMessage = `Error al actualizar el libro. Status: ${err.status}`;
          this.cd.detectChanges();
        }
      });
    } else {
      this.bookService.create(this.book).subscribe({
        next: () => {
          this.successMessage = 'Libro creado correctamente.';
          this.cd.detectChanges();
          setTimeout(() => this.router.navigate(['/books']), 1200);
        },
        error: (err) => {
          this.errorMessage = `Error al crear el libro. Status: ${err.status}`;
          this.cd.detectChanges();
        }
      });
    }
  }
}
