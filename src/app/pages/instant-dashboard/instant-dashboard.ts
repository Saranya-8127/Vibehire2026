import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-instant-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './instant-dashboard.html',
  styleUrls: ['./instant-dashboard.scss'],
})
export class InstantDashboard {

  sidebarCollapsed = false;
  activePanel: string = 'latest';

  jobData: any = {
    latest: {
      stats: { total: 12, applied: 3, newToday: 8 },
      jobs: [
        { title: "Frontend Developer", company: "TechCorp", location: "Hyderabad", status: "new", salary: "₹12-18LPA" },
        { title: "React Developer", company: "MobileX", location: "Remote", status: "new", salary: "₹15-22LPA" }
      ]
    },
    unfinished: {
      stats: { total: 8, pendingDocs: 4, followUp: 4 },
      jobs: [
        { title: "Backend Developer", company: "DataSync", location: "Hyderabad", status: "pending", action: "Documents pending" }
      ]
    },
    matched: {
      stats: { total: 5, highMatch: 3, applied: 2 },
      jobs: [
        { title: "Full Stack Developer", company: "InnovateLabs", location: "Hyderabad", status: "matched", matchScore: "92%" }
      ]
    },
    hrstatus: {
      stats: { total: 3, interviews: 2, offers: 1 },
      jobs: [
        { title: "Interview Scheduled", company: "TechCorp", location: "Hyderabad", status: "hr", nextStep: "Dec 28, 10AM" }
      ]
    }
  };

  // ✅ This returns only the active panel data
  get currentData() {
    return this.jobData[this.activePanel];
  }

  toggleSidebar() {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  setPanel(panel: string) {
    this.activePanel = panel;
  }

  formatKey(key: string) {
    return key.replace(/([A-Z])/g, ' $1');
  }
}