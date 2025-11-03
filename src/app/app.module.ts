import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { EventsComponent } from './components/events/events.component';
import { MenuListComponent } from './components/menu-list/menu-list.component';
import { GalleryComponent } from './components/gallery/gallery.component';
import { QuoteFormComponent } from './components/quote-form/quote-form.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';
import { FooterComponent } from './components/footer/footer.component';
import { AboutComponent } from './components/about/about.component';
import { RegionalMenuComponent } from './components/regional-menu/regional-menu.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    HeroComponent,
    EventsComponent,
    MenuListComponent,
    GalleryComponent,
    QuoteFormComponent,
    TestimonialsComponent,
    FooterComponent,
    AboutComponent,
    RegionalMenuComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
