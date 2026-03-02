import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService, ThemeType } from '../../services/theme.service';
import { JobsComponent } from '../jobs/jobs.component';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, JobsComponent],
  template: `
    <div class="home-container" [ngClass]="(activeTheme$ | async) || 'corporate'">
      <!-- Dynamic Banner -->
      <div class="banner-section" [style.background-image]="bannerImage$ | async">
        <div class="banner-overlay"></div>
        <div class="banner-content">
          <h1>Welcome to Your Future</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        </div>
      </div>
      
      <!-- Jobs Section -->
      <div class="jobs-section">
        <app-jobs></app-jobs>
      </div>
    </div>
  `,
  styles: [`
    .home-container {
      width: 100%;
    }

    /* Banner Styles */
    .banner-section {
      height: 500px;
      background-size: cover;
      background-position: center;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 0 4rem;
    }

    .banner-overlay {
      position: absolute;
      top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(0,0,0,0.4); /* Darken image for text readability */
      z-index: 1;
    }

    .banner-content {
      position: relative;
      z-index: 2;
      color: white;
      max-width: 800px;
    }

    h1 {
      font-size: 3.5rem;
      margin-bottom: 1rem;
      text-shadow: 0 2px 4px rgba(0,0,0,0.5);
    }
    
    p {
      font-size: 1.2rem;
      line-height: 1.6;
      text-shadow: 0 1px 2px rgba(0,0,0,0.5);
    }

    /* Theme Specific Alignments */
    .home-container.corporate .banner-content {
      margin: 0 auto;
      text-align: center;
    }
    
    .home-container.american-greetings .banner-content {
      margin: 0 auto;
      text-align: center;
    }

    .home-container.aerospace .banner-content {
      margin: 0;
      text-align: left;
    }

    .jobs-section {
      padding: 3rem 2rem;
    }
  `]
})
export class HomeComponent {
  activeTheme$: Observable<ThemeType>;
  bannerImage$: Observable<string>;

  constructor(private themeService: ThemeService) {
    this.activeTheme$ = this.themeService.activeTheme$;

    this.bannerImage$ = this.activeTheme$.pipe(
      map(theme => {
        switch (theme) {
          case 'aerospace': return 'url(https://www.lockheedmartin.com/content/dam/lockheed-martin/careers/product-imagery/WTBAB---F-35.jpg)';
          case 'american-greetings': return 'url(https://www.printingcafe.co.uk/wp-content/uploads/2020/03/Greeting-Cards-Printing-.jpg)';
          case 'corporate':
          default: return 'url(https://imgcdn.stablediffusionweb.com/2024/9/26/3bdb41f1-09e1-49b7-b8a2-a3033fcadce9.jpg)';
        }
      })
    );
  }
}
