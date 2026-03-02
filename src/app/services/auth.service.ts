import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    experience: any[];
    education: any[];
    avatar?: string; // Base64 or URL
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private userSubject = new BehaviorSubject<User | null>({
        firstName: 'Jane',
        lastName: 'Doe',
        email: 'jane.doe@example.com',
        phone: '555-0123',
        experience: [
            { role: 'Junior Designer', company: 'Creative Agency', years: '2020-2022' }
        ],
        education: [
            { degree: 'B.Des', school: 'Design Institute' }
        ],
        avatar: 'assets/images/default-avatar.png'
    });

    user$ = this.userSubject.asObservable();

    constructor() { }

    updateUser(updates: Partial<User>) {
        const current = this.userSubject.value;
        if (current) {
            this.userSubject.next({ ...current, ...updates });
        }
    }

    login(email: string, password: string): Observable<boolean> {
        // Mock login
        this.userSubject.next({
            firstName: 'Jane',
            lastName: 'Doe',
            email: email,
            phone: '555-0123',
            experience: [],
            education: [],
            avatar: 'assets/images/default-avatar.png'
        });
        return new BehaviorSubject(true);
    }

    signup(userData: any): Observable<boolean> {
        // Mock signup
        this.userSubject.next({
            firstName: userData.firstName || 'New',
            lastName: userData.lastName || 'User',
            email: userData.email,
            phone: '',
            experience: [],
            education: [],
            avatar: 'assets/images/default-avatar.png'
        });
        return new BehaviorSubject(true);
    }

    logout() {
        this.userSubject.next(null);
    }
}
