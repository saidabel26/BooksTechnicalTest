import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BookService } from '../../../services/book.service';
import { Book } from '../../../models/book.model';

@Component({
  selector: 'app-book-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './book-detail.html'
})
export class BookDetail implements OnInit {
  book: Book | null = null;
  errorMessage = '';
  loading = false;

  constructor(
    private bookService: BookService,
    private route: ActivatedRoute,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loading = true;

    this.bookService.getById(id).subscribe({
      next: (data) => {
        this.book = data;
        this.loading = false;
        this.cd.detectChanges();
      },
      error: (err) => {
        this.errorMessage = `Error al obtener libro. Status: ${err.status}`;
        this.loading = false;
        this.cd.detectChanges();
      }
    });
  }
}
