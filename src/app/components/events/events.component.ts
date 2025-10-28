import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';
import { EventType } from '../../models';

@Component({
  selector: 'app-events',
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.scss']
})
export class EventsComponent implements OnInit {
  events: EventType[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.getEvents().subscribe({
      next: (events) => {
        this.events = events;
      },
      error: (error) => {
        console.error('Error loading events:', error);
        // Fallback data
        this.events = [
          { id: 'birthday', title: 'Birthday', description: 'Custom cakes & party platters', icon: '🎂' },
          { id: 'marriage', title: 'Marriage (Wedding) Menu', description: 'Traditional wedding feast', icon: '💍' },
          { id: 'corporate', title: 'Corporate', description: 'On-time corporate catering', icon: '🏢' }
        ];
      }
    });
  }

  trackByEventId(index: number, event: EventType): string {
    return event.id;
  }

  highlightMenu(eventId: string): void {
    // This will be used to highlight the relevant menu section
    // Implementation will be added when we create the menu interaction functionality
    console.log('Highlighting menu for event:', eventId);
  }
}
