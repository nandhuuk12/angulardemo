import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, map } from 'rxjs';
import { BusinessInfo, EventType, Menus, GalleryItem, Testimonial, QuoteRequest } from '../models';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private dataUrl = 'assets/data/menus.json';

  constructor(private http: HttpClient) { }

  getBusinessInfo(): Observable<BusinessInfo> {
    return this.http.get<any>(this.dataUrl).pipe(
      map(data => data.business)
    );
  }

  getEvents(): Observable<EventType[]> {
    return this.http.get<any>(this.dataUrl).pipe(
      map(data => data.events)
    );
  }

  getMenus(): Observable<Menus> {
    return this.http.get<any>(this.dataUrl).pipe(
      map(data => data.menus)
    );
  }

  getGalleryItems(): Observable<GalleryItem[]> {
    return this.http.get<any>(this.dataUrl).pipe(
      map(data => data.gallery)
    );
  }

  getTestimonials(): Observable<Testimonial[]> {
    const mockTestimonials: Testimonial[] = [
      {
        name: "Priya Sharma",
        text: "Excellent South Indian catering for my daughter's birthday. The food was authentic and delicious!",
        rating: 5,
        event: "Birthday"
      },
      {
        name: "Rajesh Kumar",
        text: "Outstanding wedding catering service. Guests are still talking about the amazing food!",
        rating: 5,
        event: "Wedding"
      },
      {
        name: "Meera Patel",
        text: "Professional corporate catering. On time, hygienic, and tasty. Highly recommended!",
        rating: 5,
        event: "Corporate"
      }
    ];
    return of(mockTestimonials);
  }

  submitQuote(quote: QuoteRequest): Observable<any> {
    console.log('Quote submitted:', quote);
    return of({ success: true, message: 'Quote request submitted successfully!' });
  }
}
