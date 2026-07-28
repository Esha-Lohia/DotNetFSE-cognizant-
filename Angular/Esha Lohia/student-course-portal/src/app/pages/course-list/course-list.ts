import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseCardComponent } from '../../components/course-card/course-card';
import { Course } from '../../models/course';
import { HighlightDirective } from '../../directives/highlight';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [
    CommonModule,
    CourseCardComponent,
    HighlightDirective
  ],
  templateUrl: './course-list.html',
  styleUrl: './course-list.css'
})
export class CourseListComponent implements OnInit {

  constructor(private cdr: ChangeDetectorRef) {}

  isLoading = true;

courses: Course[] = [
  { id: 1, name: 'Angular', code: 'ANG101', credits: 1, gradeStatus: 'passed' },
  { id: 2, name: 'Java', code: 'JAVA201', credits: 3, gradeStatus: 'failed' },
  { id: 3, name: 'Python', code: 'PY301', credits: null as any, gradeStatus: 'pending' }
];

  selectedCourseId: number | null = null;

  ngOnInit(): void {
    setTimeout(() => {
      this.isLoading = false;
      this.cdr.detectChanges();
    }, 1500);
  }

  onEnroll(courseId: number) {
    console.log('Enrolling in course:', courseId);
    this.selectedCourseId = courseId;
  }

  // trackBy improves performance by reusing DOM elements
  trackByCourseId(index: number, course: Course) {
    return course.id;
  }
}