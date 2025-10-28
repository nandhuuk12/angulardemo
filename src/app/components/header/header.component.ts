import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';
import { BusinessInfo } from '../../models';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  businessInfo: BusinessInfo | null = null;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.getBusinessInfo().subscribe({
      next: (info) => {
        this.businessInfo = info;
      },
      error: (error) => {
        console.error('Error loading business info:', error);
        // Fallback data
        this.businessInfo = {
          name: 'Nans Catering',
          email: 'nandha1224@gmail.com',
          phone: '+918220527213'
        };
      }
    });
  }
}
