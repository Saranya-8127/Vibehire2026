import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type FestiveType = 'none' | 'christmas';

@Injectable({
    providedIn: 'root'
})
export class FestiveService {
    private activeFestiveSubject = new BehaviorSubject<FestiveType>('none');
    activeFestive$ = this.activeFestiveSubject.asObservable();

    constructor() {
        // Default to none
    }

    setFestive(type: FestiveType) {
        this.activeFestiveSubject.next(type);
        document.documentElement.setAttribute('data-festive', type);
    }

    get currentFestive() {
        return this.activeFestiveSubject.value;
    }
}
