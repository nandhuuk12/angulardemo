import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { BusinessInfo, QuoteRequest } from '../../models';

@Component({
  selector: 'app-quote-form',
  templateUrl: './quote-form.component.html',
  styleUrls: ['./quote-form.component.scss']
})
export class QuoteFormComponent implements OnInit {
  quoteForm: FormGroup;
  businessInfo: BusinessInfo | null = null;
  isSubmitting = false;
  showSuccessMessage = false;
  minDate: string;

  constructor(
    private fb: FormBuilder,
    private dataService: DataService
  ) {
    // Set minimum date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    this.minDate = tomorrow.toISOString().split('T')[0];

    this.quoteForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[\+]?[1-9][\d\s\-\(\)]{7,15}$/)]],
      eventType: ['', Validators.required],
      eventDate: ['', Validators.required],
      location: ['', [Validators.required, Validators.minLength(5)]],
      guestCount: ['', [Validators.required, Validators.min(1)]],
      message: ['']
    });
  }

  ngOnInit(): void {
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

  isFieldInvalid(fieldName: string): boolean {
    const field = this.quoteForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  onSubmit(): void {
    if (this.quoteForm.valid) {
      this.isSubmitting = true;
      
      const quoteRequest: QuoteRequest = {
        name: this.quoteForm.value.name,
        email: this.quoteForm.value.email,
        phone: this.quoteForm.value.phone,
        eventType: this.quoteForm.value.eventType,
        eventDate: this.quoteForm.value.eventDate,
        location: this.quoteForm.value.location,
        guestCount: parseInt(this.quoteForm.value.guestCount),
        message: this.quoteForm.value.message || ''
      };

      this.dataService.submitQuote(quoteRequest).subscribe({
        next: (response) => {
          this.isSubmitting = false;
          this.showSuccessMessage = true;
          this.scrollToSuccess();
        },
        error: (error) => {
          this.isSubmitting = false;
          console.error('Error submitting quote:', error);
          // In a real application, you would show an error message to the user
          alert('There was an error submitting your request. Please try again or call us directly.');
        }
      });
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.quoteForm.controls).forEach(key => {
        this.quoteForm.get(key)?.markAsTouched();
      });
    }
  }

  resetForm(): void {
    this.showSuccessMessage = false;
    this.quoteForm.reset();
    // Scroll back to form
    document.querySelector('.quote-form-element')?.scrollIntoView({ 
      behavior: 'smooth', 
      block: 'start' 
    });
  }

  private scrollToSuccess(): void {
    setTimeout(() => {
      document.querySelector('.success-message')?.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center' 
      });
    }, 100);
  }
}
