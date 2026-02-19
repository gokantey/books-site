import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Book {
  title: string;
  author: string;
  year: number;
  coverUrl: string;          
}

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './books.html',
  styleUrl: './books.css'
})
export class BooksComponent {
  books: Book[] = [
    {
      title: 'Red Rising',
      author: 'Pierce Brown',        
      year: 2014,
      coverUrl: 'assets/covers/red-rising.jpg'
    },
    {
      title: 'Fire and Blood',
      author: 'George R.R. Martin',
      year: 1999,
      coverUrl: 'assets/covers/fire-and-blood.jpg'
    },
    {
      title: 'Alex Rider',
      author: 'Anthony Horowitz',
      year: 2000,
      coverUrl: 'assets/covers/alex-rider.jpg'
    },

    {
      title: 'To Kill A Mockingbird',
      author: 'Harper Lee',
      year: 1960,
      coverUrl: 'assets/covers/to-kill-a-mockingbird.jpg'
    }
    
  ];
}