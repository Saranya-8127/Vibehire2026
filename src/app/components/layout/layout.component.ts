import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { FestiveService } from '../../services/festive.service';
import { ThemeService, ThemeType } from '../../services/theme.service';
import { Observable } from 'rxjs';
import { DOCUMENT } from '@angular/common';
import { Inject } from '@angular/core';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="layout-container">
      <header class="main-header">
        <div class="nav-left">
          <a routerLink="/" class="nav-link" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Home</a>
          <a routerLink="/profile" class="nav-link" routerLinkActive="active">Profile</a>
        </div>
        
        <div class="nav-center">
          <img 
            class="header-logo" 
            [src]="
    (activeFestive$ | async) === 'christmas'
      ? 'assets/images/Vibehirechristmas.png'
      : (activeFestive$ | async) === 'halloween'
        ? 'assets/images/VibehireHalloween.png'
        : 'assets/images/Vibehirelogo.png'
  " 
            alt="Vibehire">    
        </div>

        <div class="nav-right controls">
          <!-- Theme Toggle -->
          <div class="control-item">
            <button class="icon-btn" (click)="toggleThemeMenu()">
                <!-- Shirt Icon -->
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>
            </button>
            <div class="dropdown-menu" *ngIf="showThemeMenu">
                <div (click)="setTheme('corporate')">Corporate</div>
                <div (click)="setTheme('aerospace')">Lockheed Martin</div>
                <div (click)="setTheme('american-greetings')">American Greetings</div>
            </div>
          </div>

          <!-- Festive Toggle -->
          <div class="control-item">
            <button class="icon-btn" (click)="toggleFestiveMenu()">
                <!-- Calendar Icon -->
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
            </button>
             <div class="dropdown-menu" *ngIf="showFestiveMenu">
                <div (click)="setFestive('none')">None</div>
                <div (click)="setFestive('christmas')">Christmas</div>
                <div (click)="setFestive('halloween')">Halloween</div>
            </div>
          </div>
        </div>
      </header>
    <section 
      *ngIf="(activeFestive$ | async) === 'christmas' && heroVisible" 
      class="netflix-hero">  
        <div class="light-sweep"></div>
        <h1 class="festive-title" [style.transform]="'scale(' + (1 + scrollProgress * 0.5) + ')'"
            [style.opacity]="1 - scrollProgress">
          Merry Christmas!
        </h1>
      </section>
      <section 
  *ngIf="(activeFestive$ | async) === 'halloween' && heroVisible" 
  class="halloween-hero">

  <div class="halloween-content">
    
    
    <h1 class="halloween-title"
        [style.transform]="'scale(' + (1 + scrollProgress * 0.3) + ')'"
        [style.opacity]="1 - scrollProgress">
      Happy Halloween
    </h1>

  </div>
    
</section>
      <main class="content">
        <router-outlet></router-outlet>
      </main>

      <!-- Festive Overlay -->
      
      <div *ngIf="(activeFestive$ | async) === 'christmas'" class="festive-overlay christmas">        
        
        <div class="reindeer-container">
             <img src="https://png.pngtree.com/png-vector/20241204/ourmid/pngtree-santa-claus-reindeer-transparent-christmas-free-images-photos-png-image_14562057.png" alt="Reindeer">
        </div>

        <div class="santa-container">
           <img src="https://static.vecteezy.com/system/resources/thumbnails/032/416/796/small_2x/cute-santa-claus-in-3d-cartoon-style-isolated-on-transparent-background-ai-generative-png.png" alt="Santa" class="santa-anim">
        </div>
        
      </div>
      <div *ngIf="(activeFestive$ | async) === 'halloween'" class="festive-overlay halloween">

  <div class="pumpkin-container">
    <img src="assets/images/halloweenPumpkin.png" alt="Pumpkin" class="pumpkin-anim">
  </div>

</div>
    </div>
  `,
  styles: [`
    .header-logo { 
    height: 180px;
    width: 300px; 
    }
    .layout-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      position: relative;
    }

    /* Festive Background Override - Deep Night Blue instead of Red */
    :host ::ng-deep [data-festive="christmas"] body {
       background: radial-gradient(circle at center, #0a192f 0%, #000000 100%) !important;
       color: #fff !important;
       font-family: 'Fredoka', sans-serif !important;
    }
    
    .festive-overlay.christmas {
       background: transparent; /* Rely on body bg */
       position: fixed;
       top: 0; left: 0; width: 100%; height: 100%;
       z-index: 0;
       pointer-events: none;
    }

    .content, .main-header {
      z-index: 10;
      position: relative;
    }
    
    :host-context([data-festive="christmas"]) .main-header {
        background: rgba(255,255,255,0.9);
        border-radius: 0 0 20px 20px;
        margin: 0 1rem;
    }

    .main-header {
      height: var(--header-height);
      background-color: var(--surface-color);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 2rem;
      border-bottom: 1px solid rgba(0,0,0,0.1);
      z-index: 100;
     position: fixed !important;
    width: 100% !important;
    }

    .nav-left { display: flex; gap: 1.5rem; }
    .nav-link { text-decoration: none; color: var(--text-color); font-weight: 500; font-size: 1rem; }
    .nav-link.active { color: var(--primary-color); font-weight: bold; }
    .nav-center .logo { font-weight: bold; font-size: 1.5rem; color: var(--primary-color); }
    .nav-right { display: flex; gap: 1rem; }

    .control-item { position: relative; }
    .icon-btn {
        background: none; border: none; cursor: pointer; color: var(--text-color);
        padding: 0.5rem; border-radius: 50%; display: flex; align-items: center; justify-content: center;
    }
    .icon-btn:hover { background-color: rgba(0,0,0,0.05); color: var(--primary-color); }

    .dropdown-menu {
        position: absolute; top: 100%; right: 0; background: var(--surface-color);
        border: 1px solid rgba(0,0,0,0.1); border-radius: var(--border-radius);
        box-shadow: 0 4px 12px rgba(0,0,0,0.1); padding: 0.5rem 0; min-width: 150px; margin-top: 0.5rem; z-index: 1000;
    }
    .dropdown-menu div { padding: 0.5rem 1rem; cursor: pointer; color: var(--text-color); }
    .dropdown-menu div:hover { background-color: rgba(0,0,0,0.05); color: var(--primary-color); }

    .content { flex: 1; padding: 0; overflow-x: hidden; }

    /* Festive */
    .christmas .lights-layer {
       position: absolute; top: 0; width: 100%; height: 40px; 
       background: url('https://png.pngtree.com/png-clipart/20220911/original/pngtree-christmas-lights-decoration-png-image_8539655.png') repeat-x;
       background-size: contain; z-index: 20; box-shadow: 0 10px 20px orange;
    }
    
    .reindeer-container {
        position: absolute;
        bottom: 20px;
        width: 200px;
        z-index: 40;
        animation: moveAcross 15s linear infinite, jump 1s ease-in-out infinite;
    }
    .reindeer-container img { width: 100%; height: auto; display: block; filter: drop-shadow(0 10px 20px rgba(0,0,0,0.5)); }

    .bells-container {
        position: absolute;
        top: -20px;
        right: 20px;
        width: 150px;
        z-index: 35;
        animation: swing 3s ease-in-out infinite alternate;
    }
    .bells-container img { width: 100%; height: auto; filter: drop-shadow(0 5px 15px rgba(255,215,0,0.5)); }

    .santa-container { position: absolute; bottom: -20px; right: -20px; z-index: 30; animation: popIn 1s forwards; }
    .santa-anim { width: 300px; height: auto; filter: drop-shadow(0 10px 30px rgba(0,0,0,0.5)); animation: hover 3s infinite alternate; }
    .tree-container { position: absolute; bottom: -40px; left: -20px; z-index: 30; animation: popIn 1.2s forwards; }
    .tree-anim { width: 250px; height: auto; filter: drop-shadow(0 10px 30px rgba(0,0,0,0.5)); animation: hover 3.5s infinite alternate-reverse; }

    @keyframes popIn { from { transform: translateY(100px) scale(0.8); opacity: 0; } to { transform: translateY(0) scale(1); opacity: 1; }}
    @keyframes hover { from { transform: translateY(0); } to { transform: translateY(-15px); }}
    
    @keyframes moveAcross { 
        0% { left: 100%; transform: scaleX(-1); } 
        100% { left: -250px; transform: scaleX(-1); }
    }
    @keyframes jump {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-80px); }
    }
    @keyframes swing {
        from { transform: rotate(-5deg); }
        to { transform: rotate(5deg); }
    }
       /* 🎬 Netflix-style Christmas Hero (Fixed Banner) */
.netflix-hero {
  position: fixed;
  top: var(--header-height);   /* 👈 important */
  left: 0;
  width: 100%;
  height: calc(100vh - var(--header-height));
  background: linear-gradient(180deg, #fff1e6 0%, #ffffff 70%);  
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  z-index: 5;
}

/* Make sure header stays above */
.main-header {
  z-index: 1000;
  position: relative;
}

/* Hero Text */
.netflix-hero h1 {
  font-size: 80px;
  color:  #2d6a4f;
  z-index: 2;
  letter-spacing: 3px;
  text-align: center;
  text-transform: uppercase;
}

/* Smooth zoom animation */
@keyframes zoomIn {
  0% { transform: scale(0.8); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}
:host-context([data-festive="christmas"]) .content {
   margin-top: 120vh;
}
   /* Halloween Hero */
/* 🎃 Halloween Hero */
.halloween-hero {
  position: fixed;
  top: var(--header-height);
  left: 0;
  width: 100%;
  height: calc(100vh - var(--header-height));

  background-image: url("https://wallpaperaccess.com/full/7067891.jpg");
background-size: cover;
background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;

  overflow: hidden;
  z-index: 5;
}

.halloween-title {
position: relative;
top:-50px;
  color: #ff8500;
  text-shadow:
    0 0 10px rgba(255,133,0,0.8),
    0 0 30px rgba(255,133,0,0.5),
    0 0 60px rgba(255,0,85,0.3);
}
.boo-image {
  filter:
    drop-shadow(0 0 20px rgba(226, 12, 94, 0.8))
    drop-shadow(0 0 60px rgba(253, 122, 0, 0.4)) !Important;
}

/* Layout container */
.halloween-content {
  display: flex;
  align-items: center;      /* vertical center */
  justify-content: center;
  gap: 80px;
  width: 100%;
  padding: 0 8vw;
}

/* 🎃 Text */
.halloween-title {
  font-size: 80px;
  // color: #ff7a00;
  text-transform: uppercase;
  letter-spacing: 4px;
  animation: heartbeat 1.5s infinite;
}

/* 👻 Image */
.boo-image {
  width: 320px;
  animation: riseUp 3s ease-out forwards;
  filter: drop-shadow(0 30px 60px rgba(255, 120, 0, 0.6));
}
  @keyframes riseUp {
  0% {
    transform: translateY(1000px) scale(0.7);
    opacity: 0;
  }
  100% {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
}

@keyframes heartbeat {
  0% { transform: scale(1); }
  25% { transform: scale(1.05); }
  40% { transform: scale(1); }
  60% { transform: scale(1.08); }
  100% { transform: scale(1); }
}
  :host-context([data-festive="halloween"]) .content {
   margin-top: 120vh;
}
   .pumpkin-container img {
    width: 250px;
    left: 100px;
    position: relative;
    top: -50px;
}
  `]
})
export class LayoutComponent {
   heroVisible = true;   
  activeFestive$: Observable<string>;
  showThemeMenu = false;
  showFestiveMenu = false;
scrollProgress = 0;

  @HostListener('window:scroll', [])
  onScroll() {
    const scrollY = window.scrollY;
    const heroHeight = window.innerHeight;

    this.scrollProgress = Math.min(scrollY / heroHeight, 1);
     if (this.scrollProgress >= 1) {
    this.heroVisible = false;
  } else {
    this.heroVisible = true;
  }
  }


  // constructor(private themeService: ThemeService, private festiveService: FestiveService) {
  //   this.activeFestive$ = this.festiveService.activeFestive$;
  // }
  constructor(
  private themeService: ThemeService,
  private festiveService: FestiveService,
  @Inject(DOCUMENT) private document: Document
) {
  this.activeFestive$ = this.festiveService.activeFestive$;

  this.activeFestive$.subscribe(festive => {
    if (festive === 'christmas') {
    } else {
      this.document.body.style.overflow = 'auto';
    }
  });
}


  toggleThemeMenu() { this.showThemeMenu = !this.showThemeMenu; this.showFestiveMenu = false; }
  toggleFestiveMenu() { this.showFestiveMenu = !this.showFestiveMenu; this.showThemeMenu = false; }

  setTheme(theme: string) {
    this.themeService.setTheme(theme as ThemeType);
    this.showThemeMenu = false;
  }

  setFestive(festive: string) {
    this.festiveService.setFestive(festive as any);
    this.showFestiveMenu = false;
  }
  
}
