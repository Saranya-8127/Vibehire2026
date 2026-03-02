import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type ThemeType = 'corporate' | 'aerospace' | 'american-greetings';

export interface ThemeDefinition {
  name: string;
  id: ThemeType;
  properties: {
    [key: string]: string; // CSS variables
  };
}

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private activeThemeSubject = new BehaviorSubject<ThemeType>('corporate');
  activeTheme$ = this.activeThemeSubject.asObservable();

  constructor() {
    this.setTheme('corporate');
  }

  setTheme(theme: ThemeType) {
    this.activeThemeSubject.next(theme);
    document.documentElement.setAttribute('data-theme', theme);
  }

  get currentTheme() {
    return this.activeThemeSubject.value;
  }
}
