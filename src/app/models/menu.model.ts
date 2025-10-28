export interface MenuItem {
  name: string;
  desc: string;
  veg: boolean;
  priceRange?: string;
  image?: string;
}

export interface MenuSection {
  [key: string]: MenuItem[];
}

export interface Menus {
  breakfast: MenuItem[];
  lunch: MenuItem[];
  tea: MenuItem[];
  dinner: MenuItem[];
  birthday_special: MenuItem[];
  marriage_menu: MenuItem[];
  reception_menu: MenuItem[];
}
