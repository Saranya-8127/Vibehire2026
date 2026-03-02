import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService, User } from '../../services/auth.service';
import { ThemeService, ThemeType } from '../../services/theme.service';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="profile-container" *ngIf="user" [ngClass]="(themeService.activeTheme$ | async) || 'corporate'">
      <!-- Sidebar / Header Area -->
      <aside class="profile-sidebar">
         <div class="avatar-card">
            <!-- Avatar Wrapper -->
            <div class="avatar-wrapper">
                <!-- Corporate Ring -->
                <div class="progress-ring" *ngIf="(activeTheme$ | async) === 'corporate'" [style.--percent]="completionPercent">
                    <div class="progress-circle"></div>
                </div>
                
                <div class="avatar-box">
                    <img src="https://th.bing.com/th/id/R.178759f5447de6df021e833e2dd049d6?rik=sufS5zbTC%2bV%2bgg&riu=http%3a%2f%2fheadshotpro-ai.com%2fassets%2f3-CKxD6QLJ.jpg&ehk=fGNi5yoRJvk%2fmFVYeewYXsOdaIYNCE3Lb1WXq7tXqHc%3d&risl=&pid=ImgRaw&r=0" alt="Profile">
                    <label class="upload-btn">
                        📷
                        <input type="file" (change)="onFileSelected($event)" accept="image/*" hidden>
                    </label>
                </div>
            </div>

            <div class="user-info">
                <h1>{{ user.firstName }} {{ user.lastName }}</h1>
                <p class="role-title">Software Engineer</p>
                <p class="email">{{ user.email }}</p>

                <!-- Lockheed Tech Bar -->
                <div class="tech-progress" *ngIf="(activeTheme$ | async) === 'aerospace'">
                    <div class="bar-label">SYNC STATUS: {{ completionPercent }}%</div>
                    <div class="bar-track"><div class="bar-fill" [style.width.%]="completionPercent"></div></div>
                </div>

                <!-- American Greetings Fun Bar -->
                <div class="fun-progress" *ngIf="(activeTheme$ | async) === 'american-greetings'">
                    <span>Profile Power!</span>
                    <div class="fun-track"><div class="fun-fill" [style.width.%]="completionPercent"></div></div>
                </div>
            </div>
            
            <button (click)="logout()" class="logout-btn">Sign Out</button>
         </div>
         
         <!-- Stats (Sidebar for Corporate) -->
         <div class="stats-sidebar corporate-only" *ngIf="(activeTheme$ | async) === 'corporate'">
             <div class="mini-stat">
                <strong>{{ user.experience.length }}</strong> Roles
             </div>
             <div class="mini-stat">
                <strong>{{ user.education.length }}</strong> Degrees
             </div>
         </div>
      </aside>

      <!-- Main Content Area -->
      <main class="profile-content">
        <!-- Personal Info -->
        <section class="card personal-card">
          <div class="card-header">
            <h2>Personal Identity</h2>
          </div>
          <form [formGroup]="personalForm" (ngSubmit)="updatePersonal()">
            <div class="form-grid">
              <div class="form-group">
                <label>First Name</label>
                <input formControlName="firstName">
              </div>
              <div class="form-group">
                <label>Last Name</label>
                <input formControlName="lastName">
              </div>
              <div class="form-group">
                <label>Email</label>
                <input formControlName="email">
              </div>
              <div class="form-group">
                <label>Phone</label>
                <input formControlName="phone">
              </div>
            </div>
            <div class="form-actions">
            <button (click)="goToInstantDashboard()" class="dashboard-btn">
              Instant Dashboard
            </button>
               <button type="submit" [disabled]="!personalForm.dirty">Save Updates</button>
            </div>
          </form>
        </section>

        <!-- Experience Section -->
        <section class="card experience-card">
            <div class="card-header">
                <h2>Work Experience</h2>
                <button class="add-btn" (click)="addExperience()">+ Add Role</button>
            </div>
            
            <div class="list-items">
                <div *ngFor="let exp of user.experience; let i = index" class="list-item">
                    <div class="item-details">
                        <strong>{{ exp.role }}</strong> at {{ exp.company }}
                        <span class="meta">{{ exp.years }}</span>
                        <p class="desc" *ngIf="exp.description">{{ exp.description }}</p>
                    </div>
                     <button (click)="removeExperience(i)" class="delete-btn">×</button>
                </div>
            </div>

            <!-- Add Experience Form -->
            <form [formGroup]="experienceForm" *ngIf="showExpForm" (ngSubmit)="saveExperience()" class="add-form">
                <div class="form-grid">
                    <div class="form-group"><input formControlName="role" placeholder="Role"></div>
                    <div class="form-group"><input formControlName="company" placeholder="Company"></div>
                    <div class="form-group"><input formControlName="years" placeholder="Years (e.g. 2020-2022)"></div>
                    <div class="form-group full-width"><input formControlName="description" placeholder="Description of responsibilities"></div>
                </div>
                <div class="form-actions">
                    <button type="button" class="cancel-btn" (click)="showExpForm = false">Cancel</button>
                    <button type="submit" [disabled]="!experienceForm.valid">Save Role</button>
                </div>
            </form>
        </section>

        <!-- Education Section -->
        <section class="card education-card">
            <div class="card-header">
                <h2>Education</h2>
                <button class="add-btn" (click)="addEducation()">+ Add School</button>
            </div>

            <div class="list-items">
                <div *ngFor="let edu of user.education; let i = index" class="list-item">
                    <div class="item-details">
                        <strong>{{ edu.degree }}</strong>
                        <span class="meta">{{ edu.school }} • {{ edu.year }}</span>
                    </div>
                    <button (click)="removeEducation(i)" class="delete-btn">×</button>
                </div>
            </div>

            <!-- Add Education Form -->
            <form [formGroup]="educationForm" *ngIf="showEduForm" (ngSubmit)="saveEducation()" class="add-form">
                <div class="form-grid">
                    <div class="form-group"><input formControlName="degree" placeholder="Degree"></div>
                    <div class="form-group"><input formControlName="school" placeholder="School"></div>
                    <div class="form-group"><input formControlName="year" placeholder="Year (e.g. 2021)"></div>
                </div>
                <div class="form-actions">
                    <button type="button" class="cancel-btn" (click)="showEduForm = false">Cancel</button>
                    <button type="submit" [disabled]="!educationForm.valid">Save Education</button>
                </div>
            </form>
        </section>

      </main>
    </div>
  `,
  styles: [`
    /* --- Base Layout --- */
    .profile-container {
        max-width: 1200px; margin: 0 auto; padding: 2rem;
        display: grid; gap: 2rem;
    }

    /* --- THEME: CORPORATE --- */
    .profile-container.corporate { grid-template-columns: 300px 1fr; align-items: start; }
    .corporate .profile-sidebar {
        background: var(--surface-color); padding: 2rem; border-radius: var(--border-radius);
        box-shadow: 0 4px 12px rgba(0,0,0,0.05); text-align: center; position: sticky; top: 2rem;
    }
    .corporate .avatar-wrapper { margin: 0 auto 1rem; }
    .corporate .user-info h1 { font-size: 1.5rem; margin-bottom: 0.5rem; }
    .corporate .role-title { color: var(--secondary-color); margin-bottom: 1.5rem; }
    .mini-stat { margin-top: 1rem; color: var(--secondary-color); }
    
    /* --- THEME: LOCKHEED --- */
    .profile-container.aerospace { grid-template-columns: 1fr 1fr; grid-template-rows: auto auto; gap: 1rem; }
    .aerospace .profile-sidebar {
        grid-column: 1 / -1; display: flex; justify-content: space-between; align-items: center;
        background: rgba(11, 61, 145, 0.2); border: 1px solid var(--primary-color); padding: 1rem 2rem;
    }
    .aerospace .avatar-card { display: flex; gap: 2rem; align-items: center; width: 100%; }
    .aerospace .user-info { text-align: left; flex: 1; }
    .aerospace .stats-sidebar { display: none; }
    
    .aerospace .profile-content { grid-column: 1 / -1; display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .aerospace .card { background: rgba(0,0,0,0.5); border: 1px solid var(--primary-color); box-shadow: 0 0 10px rgba(11,61,145,0.3); }
    .aerospace h2 { color: var(--text-color); border-bottom: 1px solid var(--primary-color); padding-bottom: 0.5rem; }
    .aerospace input { background: #000; border: 1px solid #333; color: var(--text-color); font-family: monospace; }
    .aerospace .list-item { border-bottom: 1px dashed #333; }

    /* --- THEME: AMERICAN GREETINGS --- */
    .profile-container.american-greetings { display: block; max-width: 800px; }
    .american-greetings .profile-sidebar {
        background: white; padding: 3rem; border-radius: 20px; box-shadow: 0 10px 40px rgba(255,107,107,0.15);
        text-align: center; margin-bottom: 3rem; border: 4px dashed var(--secondary-color);
    }
    .american-greetings .stats-sidebar { display: none; }
    .american-greetings .profile-content .card { border-radius: 20px; border: none; box-shadow: 0 5px 20px rgba(0,0,0,0.05); background: white; }

    /* --- Shared --- */
    .card { background: var(--surface-color); padding: 2rem; border-radius: var(--border-radius); margin-bottom: 2rem; }
    .card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
    h2 { margin: 0; color: var(--primary-color); font-size: 1.2rem; }
    
    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 1rem; }
    .full-width { grid-column: 1 / -1; }
    .form-group label { display: block; margin-bottom: 0.5rem; color: var(--secondary-color); font-size: 0.9rem; }
    input { width: 100%; padding: 0.8rem; border: 1px solid #ddd; border-radius: 4px; font-size: 1rem; box-sizing: border-box; }
    
    .list-items { display: flex; flex-direction: column; gap: 1rem; }
    .list-item { display: flex; justify-content: space-between; align-items: flex-start; padding: 1rem; background: rgba(0,0,0,0.02); border-radius: 4px; }
    .item-details { display: flex; flex-direction: column; gap: 0.2rem; }
    .meta { font-size: 0.9rem; color: var(--secondary-color); }
    .desc { font-size: 0.9rem; margin-top: 0.5rem; color: var(--text-color); font-style: italic; }

    .add-form { background: rgba(0,0,0,0.02); padding: 1.5rem; border-radius: 4px; margin-top: 1rem; border: 1px dashed var(--secondary-color); }

    .avatar-wrapper { position: relative; width: 120px; height: 120px; display: flex; justify-content: center; align-items: center; margin: 0 auto; }
    .avatar-box { width: 100px; height: 100px; border-radius: 50%; overflow: hidden; position: relative; border: 4px solid var(--surface-color); z-index: 2; background: #eee; }
    .avatar-box img { width: 100%; height: 100%; object-fit: cover; }
    .upload-btn { position: absolute; bottom: 0; right: 0; left: 0; background: rgba(0,0,0,0.5); color: white; text-align: center; cursor: pointer; padding: 5px; opacity: 0; transition: opacity 0.2s; }
    .avatar-box:hover .upload-btn { opacity: 1; }

    .progress-ring { position: absolute; top: 0; left: 0; width: 100%; height: 100%; border-radius: 50%; background: conic-gradient(var(--primary-color) calc(var(--percent) * 1%), #e0e0e0 0); z-index: 1; display: flex; justify-content: center; align-items: center; }
    .progress-ring::before { content: ''; position: absolute; width: 108px; height: 108px; background: var(--surface-color); border-radius: 50%; }
    .tech-progress { margin-top: 0.5rem; font-family: monospace; }
    .bar-track { height: 8px; background: #333; border: 1px solid var(--primary-color); }
    .bar-fill { height: 100%; background: var(--text-color); }
    .fun-progress { margin-top: 1rem; font-family: 'Comic Sans MS', cursive; color: var(--primary-color); }
    .fun-track { height: 15px; background: #fff; border-radius: 10px; overflow: hidden; border: 2px solid var(--secondary-color); }
    .fun-fill { height: 100%; background: repeating-linear-gradient(45deg, var(--primary-color), var(--primary-color) 10px, var(--secondary-color) 10px, var(--secondary-color) 20px); }

    .logout-btn { margin-top: 1.5rem; background: var(--secondary-color); color: white; border: none; padding: 0.5rem 1.5rem; border-radius: 20px; cursor: pointer; }
    button { padding: 0.8rem 1.5rem; background: var(--primary-color); color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; }
    .add-btn { padding: 0.5rem 1rem; font-size: 0.9rem; }
    .cancel-btn { background: var(--secondary-color); margin-right: 1rem; }
    .delete-btn { background: transparent; color: #dc3545; font-size: 1.5rem; padding: 0; line-height: 1; }
    .delete-btn:hover { background: transparent; opacity: 0.7; }
    button:disabled { opacity: 0.6; }
  `]
})
export class ProfileComponent implements OnInit {
  user: User | null = null;
  personalForm: FormGroup;
  experienceForm: FormGroup;
  educationForm: FormGroup;

  showExpForm = false;
  showEduForm = false;

  completionPercent = 0;
  activeTheme$: Observable<ThemeType>;

  constructor(
    private authService: AuthService,
    private fb: FormBuilder,
    public themeService: ThemeService,
    private router: Router
  ) {
    this.activeTheme$ = this.themeService.activeTheme$;

    this.personalForm = this.fb.group({
      firstName: [''], lastName: [''], email: [''], phone: ['']
    });

    this.experienceForm = this.fb.group({
      role: ['', Validators.required],
      company: ['', Validators.required],
      years: [''],
      description: ['']
    });

    this.educationForm = this.fb.group({
      degree: ['', Validators.required],
      school: ['', Validators.required],
      year: ['']
    });
  }

  ngOnInit() {
    this.authService.user$.subscribe(user => {
      this.user = user;
      if (user) {
        this.personalForm.patchValue(user);
        this.calculateCompletion(user);
      } else {
        this.router.navigate(['/login']);
      }
    });
  }

  calculateCompletion(user: User) {
    let score = 0;
    let total = 6;
    if (user.firstName) score++;
    if (user.lastName) score++;
    if (user.email) score++;
    if (user.phone) score++;
    if (user.experience?.length > 0) score++;
    if (user.education?.length > 0) score++;

    this.completionPercent = Math.round((score / total) * 100);
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.authService.updateUser({ avatar: e.target.result });
      };
      reader.readAsDataURL(file);
    }
  }

  updatePersonal() {
    if (this.personalForm.valid) {
      this.authService.updateUser(this.personalForm.value);
      this.personalForm.markAsPristine();
    }
  }

  addExperience() { this.showExpForm = true; this.experienceForm.reset(); }

  saveExperience() {
    if (this.experienceForm.valid && this.user) {
      const newExp = this.experienceForm.value;
      const updatedExp = [...this.user.experience, newExp];
      this.authService.updateUser({ experience: updatedExp });
      this.showExpForm = false;
    }
  }

  removeExperience(index: number) {
    if (this.user) {
      this.authService.updateUser({ experience: this.user.experience.filter((_, i) => i !== index) });
    }
  }

  addEducation() { this.showEduForm = true; this.educationForm.reset(); }

  saveEducation() {
    if (this.educationForm.valid && this.user) {
      const newEdu = this.educationForm.value;
      const updatedEdu = [...this.user.education, newEdu];
      this.authService.updateUser({ education: updatedEdu });
      this.showEduForm = false;
    }
  }

  removeEducation(index: number) {
    if (this.user) {
      this.authService.updateUser({ education: this.user.education.filter((_, i) => i !== index) });
    }
  }
goToInstantDashboard() {
  this.router.navigate(['/instant-dashboard']);
}
  logout() { this.authService.logout(); }
}
