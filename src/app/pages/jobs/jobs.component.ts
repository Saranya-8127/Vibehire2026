import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../services/theme.service';
import { Observable } from 'rxjs';

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
}

@Component({
  selector: 'app-jobs',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="jobs-container" [ngClass]="(themeService.activeTheme$ | async) || 'corporate'">
      <h2>Open Positions</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
      <div class="jobs-grid" #jobsGrid>
        <div *ngFor="let job of jobs; let i = index" 
             class="job-card" 
             [style.--i]="i"
             [style.transform]="getCardTransform(i)"
             [style.z-index]="getZIndex(i)">
          
          <div class="card-content">
              <h3>{{ job.title }}</h3>
              <p class="company">{{ job.company }}</p>
              <div class="details">
                <span>{{ job.location }}</span> • <span>{{ job.type }}</span>
              </div>
              <button (click)="apply(job)">Apply Now</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .jobs-container {
      max-width: 1000px;
      margin: 0 auto;
      /* padding: 2rem; Remove padding to avoid double padding from Home */
    }
    
    h2 { color: var(--primary-color); text-align: center; margin-bottom: 2rem; }

    /* --- Default & Corporate: Grid --- */
    .jobs-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 1.5rem;
      transition: all 0.5s ease;
    }

    .job-card {
      background: var(--surface-color);
      padding: 1.5rem;
      border-radius: var(--border-radius);
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
      border: 1px solid rgba(0,0,0,0.05);
      transition: transform 0.3s, box-shadow 0.3s;
    }

    .job-card:hover {
      transform: translateY(-5px);
       border-color: var(--primary-color);
    }

    /* --- Aerospace: Vertical List --- */
    .jobs-container.aerospace .jobs-grid {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    .jobs-container.aerospace .job-card {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 1rem 2rem;
    }

    .jobs-container.aerospace .card-content {
        display: flex;
        align-items: center;
        width: 100%;
        justify-content: space-between;
    }
    
    .jobs-container.aerospace h3 { margin: 0; min-width: 200px; }
    .jobs-container.aerospace .company { margin: 0; min-width: 150px; }
    .jobs-container.aerospace .details { margin: 0; display: contents; }
    .jobs-container.aerospace button { width: auto; padding: 0.5rem 2rem; margin-left: 1rem; }
    .jobs-container.aerospace .job-card:hover { transform: translateX(10px); }


    /* --- American Greetings: Circular Interactive --- */
    .jobs-container.american-greetings .jobs-grid {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 500px;
      perspective: 1000px;
      transform-style: preserve-3d;
      position: relative;
      /* overflow: hidden; Removed to prevent clipping 3D */
    }

    .jobs-container.american-greetings .job-card {
      position: absolute;
      width: 300px;
      left: calc(50% - 150px);
      top: calc(50% - 100px); /* Center roughly */
      transition: transform 0.1s linear; /* Smooth follow */
      /* Override hover for carousel */
      transform: none; 
    }
    
    .jobs-container.american-greetings .job-card:hover {
        border-color: var(--primary-color);
        box-shadow: 0 0 20px rgba(0,0,0,0.2);
        z-index: 1000 !important; /* Bring to front on hover key */
    }

    h3 { margin: 0 0 0.5rem 0; color: var(--text-color); }
    .company { font-weight: bold; color: var(--primary-color); margin-bottom: 1rem; }
    .details { color: var(--secondary-color); font-size: 0.9rem; margin-bottom: 1.5rem; }

    button {
      width: 100%; padding: 0.8rem; background: var(--primary-color); color: white;
      border: none; border-radius: var(--border-radius); cursor: pointer; font-weight: bold;
    }
    button:hover { opacity: 0.9; }
  `]
})
export class JobsComponent {
  jobs: Job[] = [
    { id: 1, title: 'Aerospace Engineer', company: 'Locheed Martin', location: 'Denver, CO', type: 'Full-time' },
    { id: 2, title: 'Senior Frontend Dev', company: 'Google', location: 'Remote', type: 'Contract' },
    { id: 3, title: 'Advocate', company: 'Disney', location: 'Anaheim, CA', type: 'Full-time' },
    { id: 4, title: 'Mission Specialist', company: 'SpaceX', location: 'Hawthorne, CA', type: 'Full-time' },
    { id: 5, title: 'Theme Park Designer', company: 'Universal', location: 'Orlando, FL', type: 'Full-time' },
    { id: 6, title: 'Art Director', company: 'American Greetings', location: 'Cleveland, OH', type: 'Full-time' }
  ];

  currentRotation = 0;
  startX = 0;
  activeTheme: string = 'corporate';

  constructor(public themeService: ThemeService) {
    this.themeService.activeTheme$.subscribe(theme => this.activeTheme = theme);
  }

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    if (this.activeTheme === 'american-greetings') {
      const width = window.innerWidth;
      const normalizedX = (event.clientX / width) - 0.5; // -0.5 to 0.5
      this.currentRotation = normalizedX * 360; // Rotate full circle based on mouse
    }
  }

  // Touch support for swipe 
  @HostListener('touchmove', ['$event'])
  onTouchMove(event: TouchEvent) {
    if (this.activeTheme === 'american-greetings') {
      const width = window.innerWidth;
      const normalizedX = (event.touches[0].clientX / width) - 0.5;
      this.currentRotation = normalizedX * 360;
    }
  }

  getCardTransform(index: number): string {
    if (this.activeTheme !== 'american-greetings') return ''; // Default behavior

    const count = this.jobs.length;
    const baseAngle = 360 / count;
    const angle = (baseAngle * index) + this.currentRotation;
    const radius = 400; // Distance from center

    return `rotateY(${angle}deg) translateZ(${radius}px)`;
  }

  getZIndex(index: number): number {
    if (this.activeTheme !== 'american-greetings') return 1;

    const count = this.jobs.length;
    const baseAngle = 360 / count;
    const angle = (baseAngle * index) + this.currentRotation;

    // Normalize angle to 0-360
    const normalizedAngle = (angle % 360 + 360) % 360;

    // 0 deg (or 360) is effectively "in front" with rotateY? 
    // Wait, rotateY(0) translateZ(400) -> Z=400 (Front).
    // rotateY(180) translateZ(400) -> Z=-400 (Back).
    // So closer to 0 or 360 is higher Z.

    // We want highest z-index for angle closest to 0.
    // Distance from 0/360:
    const dist = Math.min(normalizedAngle, 360 - normalizedAngle);

    // Invert dist so smaller dist = higher Z
    return Math.round(1000 - dist);
  }

  apply(job: Job) {
    alert(`Application submitted for ${job.title} at ${job.company}!`);
  }
}
