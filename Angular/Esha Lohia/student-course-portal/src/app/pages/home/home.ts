import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit, OnDestroy {

  // Step 11
  portalName = 'Student Course Portal';

  // Step 12
  isPortalActive = true;

  // Step 13
  message = '';

  // Step 14
  searchTerm = '';

  coursesAvailable = 12;

  ngOnInit(): void {
    console.log('HomeComponent initialised — courses loaded');
  }

  ngOnDestroy(): void {
    console.log('HomeComponent destroyed');
  }

  onEnrollClick() {
    this.message = 'Enrollment opened!';
  }

  // [disabled] is one-way binding (Component → DOM)
  // [(ngModel)] is two-way binding (Component ↔ DOM)
}