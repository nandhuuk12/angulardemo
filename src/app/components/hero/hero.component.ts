import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';
import { BusinessInfo } from '../../models';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent implements OnInit {
  businessInfo: BusinessInfo | null = null;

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
