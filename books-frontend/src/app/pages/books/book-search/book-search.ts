import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BookService } from '../../../services/book.service';

@Component({
  selector: 'app-book-search',
  imports: [CommonModule, FormsModule],
  templateUrl: './book-search.html'
})
export class BookSearch {
  searchId: number | null = null;
  errorMessage = '';
  loading = false;

  constructor(
    private bookService: BookService,
    private cd: ChangeDetectorRef,
    private router: Router
  ) {}

  search(): void {
    if (this.searchId === null || this.searchId <= 0) return;

    this.loading = true;
    this.errorMessage = '';

    this.bookService.getById(this.searchId).subscribe({
      next: () => {
        this.loading = false;
        this.cd.detectChanges();
        this.router.navigate(['/books', this.searchId]);
      },
      error: (err) => {
        this.errorMessage = `No se encontró el libro o hubo un error. Status: ${err.status}`;
        this.loading = false;
        this.cd.detectChanges();
      }
    });
  }
}
