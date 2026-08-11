import { Component, OnInit, OnDestroy } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MyService } from '../Service/my-service';
import { TokhrPipe } from '../pipe/tokhr-pipe';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgClass, TokhrPipe, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit, OnDestroy {

  constructor(public MyService: MyService) {}

  currentSlide = 0;

  slides = [
    {
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1600',
      title: 'New Collection 2026',
      description: 'Discover premium electronics with amazing discounts.',
      button: 'Shop Now',
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1600',
      title: 'Gaming Accessories',
      description: 'Upgrade your gaming experience.',
      button: 'Explore',
      color: 'bg-red-600 hover:bg-red-700'
    },
    {
      image: 'https://images.unsplash.com/photo-1517336714739-489689fd1ca8?w=1600',
      title: 'Best Laptop Deals',
      description: 'Powerful laptops for everyone.',
      button: 'Buy Now',
      color: 'bg-green-600 hover:bg-green-700'
    }
  ];

  intervalId: any;

  ngOnInit(): void {
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  nextSlide() {
    this.currentSlide =
      (this.currentSlide + 1) % this.slides.length;
  }

  prevSlide() {
    this.currentSlide =
      (this.currentSlide - 1 + this.slides.length) %
      this.slides.length;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
  }
}
