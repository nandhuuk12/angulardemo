import { Component, OnInit } from '@angular/core';

interface RegionalMenuItem {
  name: string;
  desc?: string;
  signature?: boolean;
}

interface RegionalMeals {
  breakfast: RegionalMenuItem[];
  lunch: RegionalMenuItem[];
  dinner: RegionalMenuItem[];
  snacks: RegionalMenuItem[];
}

interface RegionalCuisine {
  id: string;
  name: string;
  description: string;
  meals: RegionalMeals;
}

@Component({
  selector: 'app-regional-menu',
  templateUrl: './regional-menu.component.html',
  styleUrls: ['./regional-menu.component.scss']
})
export class RegionalMenuComponent implements OnInit {
  activeTab: string = 'tamil-nadu';
  
  regionalCuisines: RegionalCuisine[] = [
    {
      id: 'tamil-nadu',
      name: 'Tamil Nadu Cuisine',
      description: 'Authentic flavors from the land of temples and traditions',
      meals: {
        breakfast: [
          { name: 'Idli + Sambar + Coconut chutney + Tomato chutney', desc: 'Soft steamed rice cakes with traditional accompaniments', signature: true },
          { name: 'Medu Vadai', desc: 'Crispy lentil donuts' },
          { name: 'Pongal (Ven / Sakkarai)', desc: 'Rice and lentil dish, sweet and savory variants' },
          { name: 'Dosa (Plain, Masala, Ghee roast, Onion)', desc: 'Crispy fermented rice crepes with various toppings', signature: true },
          { name: 'Uthappam (Veg / Onion)', desc: 'Thick rice pancakes with vegetables' },
          { name: 'Poori + Potato masala', desc: 'Fried bread with spiced potato curry' },
          { name: 'Upma (Rava / Semiya)', desc: 'Semolina or vermicelli breakfast dish' },
          { name: 'Idiyappam + Kurma / Coconut milk', desc: 'String hoppers with curry or sweet coconut milk' },
          { name: 'Filter coffee', desc: 'Traditional South Indian coffee', signature: true }
        ],
        lunch: [
          { name: 'White rice + Sambar + Rasam + More kuzhambu', desc: 'Traditional rice meal with lentil curry and tangy broth', signature: true },
          { name: 'Kootu (Chow chow / Mixed veg)', desc: 'Vegetable and lentil stew' },
          { name: 'Poriyal (Beans, Cabbage, Carrot)', desc: 'Dry vegetable stir-fries' },
          { name: 'Aviyal / Pachadi', desc: 'Mixed vegetable curry with coconut and yogurt-based sides' },
          { name: 'Appalam / Pickle', desc: 'Crispy lentil wafers and tangy preserves' },
          { name: 'Payasam (Vermicelli / Chana dal)', desc: 'Sweet milk-based desserts' },
          { name: 'Sweet (Kesari / Mysore pak)', desc: 'Traditional sweets' },
          { name: 'Curd rice', desc: 'Cooling yogurt rice to end the meal' },
          { name: 'Vatha kuzhambu / Kara kuzhambu', desc: 'Spicy tamarind-based curries' }
        ],
        dinner: [
          { name: 'Dosa varieties (Rava dosa, Pesarattu, Masala dosa)', desc: 'Evening crispy crepe varieties' },
          { name: 'Idli / Mini idli with sambar', desc: 'Steamed rice cakes with lentil curry' },
          { name: 'Chapathi + Kurma / Paneer gravy', desc: 'Wheat flatbread with vegetable or paneer curry' },
          { name: 'Lemon rice / Tamarind rice / Curd rice', desc: 'Flavored rice varieties' },
          { name: 'Parotta + Salna', desc: 'Layered flatbread with spicy curry' },
          { name: 'Idiyappam + Coconut milk', desc: 'String hoppers with sweet coconut milk' }
        ],
        snacks: [
          { name: 'Medu vadai / Masala vadai', desc: 'Crispy lentil fritters, plain and spiced' },
          { name: 'Bonda (Aloo / Mysore)', desc: 'Deep-fried potato or lentil balls' },
          { name: 'Bajji (Banana / Chilli / Onion)', desc: 'Batter-fried vegetables' },
          { name: 'Murukku / Thenkuzhal / Seedai', desc: 'Traditional crispy snacks' },
          { name: 'Sundal (Chickpea / Peanut)', desc: 'Spiced legume salads' },
          { name: 'Laddu / Poli / Jangri', desc: 'Sweet treats' },
          { name: 'Filter coffee / Sukku coffee', desc: 'Traditional and ginger-spiced coffee' }
        ]
      }
    },
    {
      id: 'kerala',
      name: 'Kerala Cuisine',
      description: 'God\'s Own Country flavors with coconut and spices',
      meals: {
        breakfast: [
          { name: 'Appam + Vegetable stew / Egg curry', desc: 'Bowl-shaped rice pancakes with curry', signature: true },
          { name: 'Puttu + Kadala curry / Banana + Sugar', desc: 'Steamed rice cylinders with chickpea curry or sweet topping', signature: true },
          { name: 'Idiyappam + Coconut milk', desc: 'String hoppers with coconut milk' },
          { name: 'Dosa + Sambar + Coconut chutney', desc: 'Crispy crepes with Kerala-style accompaniments' },
          { name: 'Uzhunnu vada', desc: 'Black gram lentil fritters' },
          { name: 'Nool puttu + Egg roast', desc: 'Thin string hoppers with spicy egg curry' },
          { name: 'Pazham pori (banana fry) + Tea', desc: 'Banana fritters with tea' }
        ],
        lunch: [
          { name: 'Red rice', desc: 'Traditional Kerala red rice' },
          { name: 'Parippu curry + Ghee', desc: 'Lentil curry with clarified butter', signature: true },
          { name: 'Sambar', desc: 'Lentil and vegetable stew' },
          { name: 'Avial', desc: 'Mixed vegetables in coconut gravy', signature: true },
          { name: 'Olan', desc: 'Ash gourd and black-eyed peas in coconut milk' },
          { name: 'Thoran (Beans / Cabbage)', desc: 'Dry vegetable dishes with coconut' },
          { name: 'Kaalan / Pachadi / Kichadi', desc: 'Yogurt-based vegetable curries' },
          { name: 'Pickle (Mango / Lemon)', desc: 'Traditional pickles' },
          { name: 'Pappadam + Banana chips', desc: 'Crispy accompaniments' },
          { name: 'Rasam + Moru curry', desc: 'Tangy broth and spiced buttermilk' },
          { name: 'Payasam (Ada pradhaman / Palada / Parippu payasam)', desc: 'Traditional desserts', signature: true }
        ],
        dinner: [
          { name: 'Kerala parotta + Veg kurma / Chicken curry', desc: 'Layered bread with curry' },
          { name: 'Appam + Egg roast / Stew', desc: 'Rice pancakes with spicy or mild curry' },
          { name: 'Idiyappam + Curry', desc: 'String hoppers with vegetable curry' },
          { name: 'Chapathi + Kadala curry', desc: 'Wheat bread with chickpea curry' },
          { name: 'Puttu + Fish curry (Non-veg variant)', desc: 'Steamed rice with fish curry' }
        ],
        snacks: [
          { name: 'Pazham pori (banana fry)', desc: 'Crispy banana fritters' },
          { name: 'Ulli vada (onion fritters)', desc: 'Spicy onion fritters' },
          { name: 'Parippu vada', desc: 'Lentil fritters' },
          { name: 'Ela ada (sweet rice pancake in leaf)', desc: 'Traditional steamed sweet in banana leaf' },
          { name: 'Achappam / Kuzhalappam', desc: 'Rose cookies and spiral-shaped sweets' },
          { name: 'Banana chips / Sharkara upperi', desc: 'Crispy banana chips, sweet and savory' },
          { name: 'Black tea / Cardamom tea', desc: 'Traditional Kerala tea preparations' }
        ]
      }
    },
    {
      id: 'andhra',
      name: 'Andhra / Telangana Cuisine',
      description: 'Fiery and flavorful cuisine from the Deccan region',
      meals: {
        breakfast: [
          { name: 'Pesarattu (green gram dosa) + Ginger chutney', desc: 'Green lentil crepe with spicy ginger chutney', signature: true },
          { name: 'Idli + Peanut chutney', desc: 'Steamed rice cakes with groundnut chutney' },
          { name: 'Upma + Ghee', desc: 'Semolina dish with clarified butter' },
          { name: 'Poori + Aloo curry', desc: 'Fried bread with spicy potato curry' },
          { name: 'Dosa + Onion chutney', desc: 'Crispy crepe with spicy onion chutney' },
          { name: 'Uggani + Mirchi bajji (Rayalaseema special)', desc: 'Puffed rice with chili fritters' },
          { name: 'Filter coffee', desc: 'Traditional South Indian coffee' }
        ],
        lunch: [
          { name: 'Rice + Pappu (Dal) + Ghee', desc: 'Rice with lentil curry and ghee', signature: true },
          { name: 'Sambar / Pulusu (Tamarind curry)', desc: 'Lentil stew or tangy tamarind curry' },
          { name: 'Rasam', desc: 'Spicy tangy broth' },
          { name: 'Gutti vankaya kura (Stuffed brinjal curry)', desc: 'Stuffed eggplant curry', signature: true },
          { name: 'Bendakaya fry / Aloo fry', desc: 'Okra or potato stir-fry' },
          { name: 'Pachadi (Gongura, Tomato, Mango)', desc: 'Tangy side dishes with various vegetables' },
          { name: 'Appadam / Vadiyalu', desc: 'Crispy lentil wafers and sun-dried snacks' },
          { name: 'Pickle (Gongura / Mango)', desc: 'Spicy pickles', signature: true },
          { name: 'Curd', desc: 'Fresh yogurt' },
          { name: 'Payasam (Saggubiyyam / Semiya)', desc: 'Sago or vermicelli dessert' }
        ],
        dinner: [
          { name: 'Pulihora (Tamarind rice)', desc: 'Tangy tamarind-flavored rice', signature: true },
          { name: 'Lemon rice / Coconut rice', desc: 'Flavored rice varieties' },
          { name: 'Chapathi + Curry', desc: 'Wheat bread with vegetable curry' },
          { name: 'Dosa / Rava dosa', desc: 'Crispy crepes' },
          { name: 'Tomato bath / Vegetable biryani', desc: 'Tomato rice or spiced rice dish' },
          { name: 'Curd rice + Pickle', desc: 'Yogurt rice with spicy pickle' }
        ],
        snacks: [
          { name: 'Mirchi bajji', desc: 'Stuffed chili fritters', signature: true },
          { name: 'Punugulu (Fried idli batter balls)', desc: 'Deep-fried fermented rice balls' },
          { name: 'Pakodi (Onion / Veg)', desc: 'Vegetable fritters' },
          { name: 'Garelu (Medu vada style)', desc: 'Lentil donuts' },
          { name: 'Sakinalu (Telangana special)', desc: 'Traditional spiral-shaped snacks' },
          { name: 'Boondi laddu / Ariselu', desc: 'Sweet treats' },
          { name: 'Tea / Coffee', desc: 'Hot beverages' }
        ]
      }
    },
    {
      id: 'karnataka',
      name: 'Karnataka Cuisine',
      description: 'Rich culinary heritage from the garden state',
      meals: {
        breakfast: [
          { name: 'Rava idli + Coconut chutney', desc: 'Semolina steamed cakes with coconut chutney' },
          { name: 'Bisi bele bath', desc: 'Spicy rice and lentil dish with vegetables', signature: true },
          { name: 'Set dosa + Veg sagu', desc: 'Mini thick dosas with mixed vegetable curry' },
          { name: 'Neer dosa + Chutney', desc: 'Thin rice crepes with coconut chutney' },
          { name: 'Uppittu (Upma) + Kesari bath (Chow chow bath combo)', desc: 'Semolina dish with sweet semolina', signature: true },
          { name: 'Thatte idli + Sambar', desc: 'Plate-sized idlis with lentil curry' },
          { name: 'Filter coffee', desc: 'Traditional South Indian coffee' }
        ],
        lunch: [
          { name: 'Rice + Sambar + Rasam', desc: 'Traditional rice meal with lentil curry and tangy broth' },
          { name: 'Saaru (Karnataka-style rasam)', desc: 'Local variety of spicy broth' },
          { name: 'Majjige huli (Yogurt curry)', desc: 'Buttermilk-based vegetable curry', signature: true },
          { name: 'Palya (Poriyal)', desc: 'Dry vegetable stir-fries' },
          { name: 'Kosambari (Salad)', desc: 'Fresh lentil and vegetable salad' },
          { name: 'Payasam (Rice / Moong dal)', desc: 'Sweet desserts' },
          { name: 'Pickle + Happala (Papad)', desc: 'Condiments and crispy wafers' },
          { name: 'Curd rice', desc: 'Yogurt rice' }
        ],
        dinner: [
          { name: 'Ragi mudde + Sambar / Curry', desc: 'Finger millet balls with curry', signature: true },
          { name: 'Dosa / Set dosa / Neer dosa', desc: 'Various types of rice crepes' },
          { name: 'Chapathi + Veg curry', desc: 'Wheat bread with vegetable curry' },
          { name: 'Tomato bath / Pulao', desc: 'Flavored rice dishes' },
          { name: 'Curd rice', desc: 'Cooling yogurt rice' }
        ],
        snacks: [
          { name: 'Maddur vada', desc: 'Famous crispy lentil fritters from Maddur', signature: true },
          { name: 'Mangalore bajji / Goli baje', desc: 'Spicy fritters from coastal Karnataka' },
          { name: 'Nippattu / Chakli', desc: 'Crispy rice and lentil snacks' },
          { name: 'Pakoda / Bonda', desc: 'Vegetable fritters' },
          { name: 'Rava laddu / Mysore pak / Holige', desc: 'Traditional sweets' },
          { name: 'Coffee', desc: 'Filter coffee' }
        ]
      }
    },
    {
      id: 'north-indian',
      name: 'North Indian Cuisine',
      description: 'Rich and aromatic flavors from Northern India',
      meals: {
        breakfast: [
          { name: 'Aloo paratha + Curd + Pickle', desc: 'Potato-stuffed flatbread with yogurt and pickle', signature: true },
          { name: 'Chole bhature', desc: 'Spicy chickpeas with fried bread', signature: true },
          { name: 'Poha / Upma', desc: 'Flattened rice or semolina breakfast' },
          { name: 'Puri + Aloo sabji', desc: 'Fried bread with spiced potato curry' },
          { name: 'Pav bhaji', desc: 'Spiced vegetable curry with bread rolls' },
          { name: 'Masala chai', desc: 'Spiced Indian tea', signature: true }
        ],
        lunch: [
          { name: 'Jeera rice / Pulao', desc: 'Cumin-flavored rice or spiced rice' },
          { name: 'Dal Tadka / Dal Makhani', desc: 'Tempered lentils or rich creamy dal', signature: true },
          { name: 'Paneer butter masala / Shahi paneer', desc: 'Creamy cottage cheese curries', signature: true },
          { name: 'Bhindi masala / Aloo gobi', desc: 'Okra or cauliflower-potato curry' },
          { name: 'Roti / Naan / Paratha', desc: 'Various Indian breads' },
          { name: 'Salad + Pickle', desc: 'Fresh salad and pickled vegetables' },
          { name: 'Gulab jamun / Rasgulla / Kheer', desc: 'Traditional sweets and desserts' }
        ],
        dinner: [
          { name: 'Veg biryani / Fried rice', desc: 'Aromatic spiced rice dishes' },
          { name: 'Roti / Butter naan + Curry', desc: 'Bread with vegetable curry' },
          { name: 'Rajma chawal / Chole chawal', desc: 'Kidney beans or chickpeas with rice' },
          { name: 'Paneer tikka masala', desc: 'Grilled cottage cheese in spicy gravy' },
          { name: 'Dal fry + Jeera rice', desc: 'Simple lentils with cumin rice' },
          { name: 'Sweet (Gajar halwa / Kheer)', desc: 'Carrot dessert or rice pudding' }
        ],
        snacks: [
          { name: 'Samosa', desc: 'Crispy pastry with spiced potato filling', signature: true },
          { name: 'Pakora (Onion / Paneer / Aloo)', desc: 'Vegetable fritters' },
          { name: 'Chaat (Bhel / Pani puri / Dahi puri)', desc: 'Street food snacks', signature: true },
          { name: 'Kachori', desc: 'Flaky pastry with lentil filling' },
          { name: 'Dhokla', desc: 'Steamed gram flour cakes' },
          { name: 'Jalebi / Imarti', desc: 'Sweet spiral treats' },
          { name: 'Masala tea', desc: 'Spiced tea' }
        ]
      }
    }
  ];

  constructor() { }

  ngOnInit(): void {
  }

  setActiveTab(cuisineId: string): void {
    this.activeTab = cuisineId;
  }

  getActiveCuisine(): RegionalCuisine {
    return this.regionalCuisines.find(cuisine => cuisine.id === this.activeTab) || this.regionalCuisines[0];
  }

  trackByCuisineId(index: number, cuisine: RegionalCuisine): string {
    return cuisine.id;
  }

  trackByItemName(index: number, item: RegionalMenuItem): string {
    return item.name;
  }
}
