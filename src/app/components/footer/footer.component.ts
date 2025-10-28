import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';
import { BusinessInfo } from '../../models';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent implements OnInit {
  businessInfo: BusinessInfo | null = null;
  currentYear: number = new Date().getFullYear();

  constructor(private dataService: DataService) {}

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
}
