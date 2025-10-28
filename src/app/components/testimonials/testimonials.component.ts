import { Component, OnInit, OnDestroy } from '@angular/core';
import { DataService } from '../../services/data.service';
import { Testimonial, BusinessInfo } from '../../models';

@Component({
  selector: 'app-testimonials',
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.scss']
})
export class TestimonialsComponent implements OnInit, OnDestroy {
  testimonials: Testimonial[] = [];
  businessInfo: BusinessInfo | null = null;
  currentIndex = 0;
  autoSlideInterval: any;
  autoSlideDelay = 5000; // 5 seconds

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.loadTestimonials();
    this.loadBusinessInfo();
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    this.stopAutoSlide();
  }

  private loadTestimonials(): void {
    this.dataService.getTestimonials().subscribe({
      next: (testimonials) => {
        this.testimonials = testimonials;
      },
      error: (error) => {
        console.error('Error loading testimonials:', error);
      }
    });
  }

  private loadBusinessInfo(): void {
    this.dataService.getBusinessInfo().subscribe({
      next: (info) => {
        this.businessInfo = info;
      },
      error: (error) => {
        console.error('Error loading business info:', error);
        this.businessInfo = {
          name: 'Nans Catering',
          email: 'nandha1224@gmail.com',
          phone: '+918220527213'
        };
      }
    });
  }

  trackByTestimonial(index: number, testimonial: Testimonial): string {
    return testimonial.name + testimonial.text.substring(0, 20);
  }

  getStars(rating: number): number[] {
    return Array(5).fill(0).map((_, i) => i + 1);
  }

  nextTestimonial(): void {
    if (this.currentIndex < this.testimonials.length - 1) {
      this.currentIndex++;
    } else {
      this.currentIndex = 0; // Loop back to first
    }
    this.resetAutoSlide();
  }

  previousTestimonial(): void {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    } else {
      this.currentIndex = this.testimonials.length - 1; // Loop to last
    }
    this.resetAutoSlide();
  }

  goToTestimonial(index: number): void {
    this.currentIndex = index;
    this.resetAutoSlide();
  }

  private startAutoSlide(): void {
    this.autoSlideInterval = setInterval(() => {
      this.nextTestimonial();
    }, this.autoSlideDelay);
  }

  private stopAutoSlide(): void {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
    }
  }

  private resetAutoSlide(): void {
    this.stopAutoSlide();
    this.startAutoSlide();
  }
}
