import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';
import { Menus, MenuItem } from '../../models';

@Component({
  selector: 'app-menu-list',
  templateUrl: './menu-list.component.html',
  styleUrls: ['./menu-list.component.scss']
})
export class MenuListComponent implements OnInit {
  menus: Menus | null = null;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.getMenus().subscribe({
      next: (menus) => {
        this.menus = menus;
      },
      error: (error) => {
        console.error('Error loading menus:', error);
        // Fallback data
        this.menus = {
          breakfast: [
            { name: 'Idli', desc: 'Soft steamed rice cakes', veg: true, priceRange: '₹60-80' },
            { name: 'Dosa', desc: 'Crispy fermented rice crepes', veg: true, priceRange: '₹80-120' }
          ],
          lunch: [
            { name: 'Sambar Rice', desc: 'Traditional lentil curry with rice', veg: true, priceRange: '₹120-150' }
          ],
          tea: [
            { name: 'Masala Chai', desc: 'Spiced Indian tea', veg: true, priceRange: '₹30-40' }
          ],
          dinner: [
            { name: 'Chicken Biryani', desc: 'Fragrant rice with spiced chicken', veg: false, priceRange: '₹220-270' }
          ],
          birthday_special: [
            { name: 'Mini Idli Shots', desc: 'Creative bite-sized idli servings', veg: true, priceRange: '₹150-200' }
          ],
          marriage_menu: [
            { name: 'Traditional Wedding Sadhya', desc: 'Elaborate banana leaf meal', veg: true, priceRange: '₹350-500' }
          ],
          reception_menu: [
            { name: 'Fusion Buffet', desc: 'Continental + South Indian combination', veg: false, priceRange: '₹400-600' }
          ]
        };
      }
    });
  }

  trackByItemName(index: number, item: MenuItem): string {
    return item.name;
  }
}
