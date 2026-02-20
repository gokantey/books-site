import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Book {
  title: string;
  author: string;
  year: number;
  coverUrl: string;          
}

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './books.html',
  styleUrl: './books.css'
})
export class BooksComponent {
  placeholder = 'assets/book-placeholder.svg';

  // UI state
  query = '';
  sort: 'newest' | 'oldest' | 'title' = 'newest';
  favorites = new Set<string>();
  selectedBook: Book | null = null;

  onCoverError(ev: Event) {
    const img = ev.target as HTMLImageElement | null;
    if (img && img.src.indexOf(this.placeholder) === -1) {
      img.src = this.placeholder;
    }
  }

  books: Book[] = [
    { title: 'Red Rising', author: 'Pierce Brown', year: 2014, coverUrl: 'https://images.unsplash.com/photo-1529245019870-59d8d0b0f7f2?auto=format&fit=crop&w=600&q=80' },
    { title: 'Fire and Blood', author: 'George R.R. Martin', year: 1999, coverUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80' },
    { title: 'Alex Rider', author: 'Anthony Horowitz', year: 2000, coverUrl: 'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=600&q=80' },
    { title: 'To Kill A Mockingbird', author: 'Harper Lee', year: 1960, coverUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80' },
    { title: 'The Hobbit', author: 'J.R.R. Tolkien', year: 1937, coverUrl: 'https://images.unsplash.com/photo-1544938230-6f8d9d5a4d2d?auto=format&fit=crop&w=600&q=80' },
    { title: '1984', author: 'George Orwell', year: 1949, coverUrl: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=600&q=80' },
    { title: 'The Name of the Wind', author: 'Patrick Rothfuss', year: 2007, coverUrl: 'https://images.unsplash.com/photo-1473186578172-c141e6798cf4?auto=format&fit=crop&w=600&q=80' },
    { title: 'Dune', author: 'Frank Herbert', year: 1965, coverUrl: 'https://images.unsplash.com/photo-1473862178043-5cd4ec0b8f71?auto=format&fit=crop&w=600&q=80' },
    { title: 'The Catcher in the Rye', author: 'J.D. Salinger', year: 1951, coverUrl: 'https://images.unsplash.com/photo-1496104679561-38ec5f4c4d4b?auto=format&fit=crop&w=600&q=80' },
    { title: 'Pride and Prejudice', author: 'Jane Austen', year: 1813, coverUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80' },
    { title: 'Brave New World', author: 'Aldous Huxley', year: 1932, coverUrl: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=600&q=80' },
    { title: 'The Girl with the Dragon Tattoo', author: 'Stieg Larsson', year: 2005, coverUrl: 'https://images.unsplash.com/photo-1526318472351-c75fcf070f3f?auto=format&fit=crop&w=600&q=80' }
  ];

  // computed list
  get filteredBooks() {
    const q = this.query.trim().toLowerCase();
    let list = this.books.filter(b => {
      if (!q) return true;
      return b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || String(b.year).includes(q);
    });

    if (this.sort === 'newest') list = list.sort((a, b) => b.year - a.year);
    else if (this.sort === 'oldest') list = list.sort((a, b) => a.year - b.year);
    else if (this.sort === 'title') list = list.sort((a, b) => a.title.localeCompare(b.title));

    return list;
  }

  toggleFavorite(book: Book) {
    const key = `${book.title}::${book.author}`;
    if (this.favorites.has(key)) this.favorites.delete(key);
    else this.favorites.add(key);
  }

  isFavorite(book: Book) {
    return this.favorites.has(`${book.title}::${book.author}`);
  }

  openDetails(book: Book) {
    this.selectedBook = book;
  }

  closeDetails() {
    this.selectedBook = null;
  }
}