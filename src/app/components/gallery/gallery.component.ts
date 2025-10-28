import { Component, OnInit, HostListener } from '@angular/core';
import { DataService } from '../../services/data.service';
import { GalleryItem } from '../../models';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.scss']
})
export class GalleryComponent implements OnInit {
  galleryItems: GalleryItem[] = [];
  showLightbox = false;
  currentImageIndex = 0;
  currentImage: GalleryItem | null = null;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.getGalleryItems().subscribe({
      next: (items) => {
        this.galleryItems = items;
      },
      error: (error) => {
        console.error('Error loading gallery:', error);
        // Fallback data for demonstration
        this.galleryItems = [
          {
            src: 'assets/images/gallery/wedding_buffet_1.jpg',
            alt: 'Wedding buffet spread',
            caption: 'Traditional Wedding Buffet Setup',
            category: 'wedding'
          },
          {
            src: 'assets/images/gallery/birthday_table.jpg',
            alt: 'Birthday party catering',
            caption: 'Birthday Party Catering Setup',
            category: 'birthday'
          },
          {
            src: 'assets/images/gallery/corporate_lunch.jpg',
            alt: 'Corporate lunch setup',
            caption: 'Corporate Event Catering',
            category: 'corporate'
          },
          {
            src: 'assets/images/gallery/idli_sambar.jpg',
            alt: 'Traditional idli and sambar',
            caption: 'Fresh Idli with Sambar and Chutneys',
            category: 'breakfast'
          },
          {
            src: 'assets/images/gallery/biryani_spread.jpg',
            alt: 'Biryani varieties',
            caption: 'Chicken and Mutton Biryani Spread',
            category: 'dinner'
          },
          {
            src: 'assets/images/gallery/festival_thali.jpg',
            alt: 'Festival special thali',
            caption: 'Festival Special Vegetarian Thali',
            category: 'festival'
          }
        ];
      }
    });
  }

  trackByGalleryItem(index: number, item: GalleryItem): string {
    return item.src;
  }

  getCategoryLabel(category: string): string {
    const categoryMap: { [key: string]: string } = {
      'wedding': 'Wedding Events',
      'birthday': 'Birthday Celebrations',
      'corporate': 'Corporate Events',
      'breakfast': 'Breakfast Menu',
      'lunch': 'Lunch Menu',
      'dinner': 'Dinner Menu',
      'tea': 'Tea & Snacks',
      'festival': 'Festival Specials',
      'reception': 'Reception Events',
      'housewarming': 'Housewarming Ceremonies',
      'babyshower': 'Baby Shower Events'
    };
    return categoryMap[category] || category;
  }

  openLightbox(index: number): void {
    this.currentImageIndex = index;
    this.currentImage = this.galleryItems[index];
    this.showLightbox = true;
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  }

  closeLightbox(): void {
    this.showLightbox = false;
    this.currentImage = null;
    document.body.style.overflow = ''; // Restore scrolling
  }

  nextImage(): void {
    if (this.currentImageIndex < this.galleryItems.length - 1) {
      this.currentImageIndex++;
      this.currentImage = this.galleryItems[this.currentImageIndex];
    }
  }

  previousImage(): void {
    if (this.currentImageIndex > 0) {
      this.currentImageIndex--;
      this.currentImage = this.galleryItems[this.currentImageIndex];
    }
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent): void {
    if (this.showLightbox) {
      switch (event.key) {
        case 'Escape':
          this.closeLightbox();
          break;
        case 'ArrowRight':
          this.nextImage();
          break;
        case 'ArrowLeft':
          this.previousImage();
          break;
      }
    }
  }
}
