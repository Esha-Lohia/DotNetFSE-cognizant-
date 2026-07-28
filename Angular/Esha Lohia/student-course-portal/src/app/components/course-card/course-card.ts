import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  OnInit,
  OnDestroy,
  SimpleChanges
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Course } from '../../models/course';
import { CreditLabelPipe } from '../../pipes/credit-label-pipe';
@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [
  CommonModule,
  CreditLabelPipe
],
  templateUrl: './course-card.html',
  styleUrl: './course-card.css'
})
export class CourseCardComponent implements OnInit, OnChanges, OnDestroy {

  @Input() course!: Course;

  @Output() enrollRequested = new EventEmitter<number>();

  ngOnInit(): void {
    console.log('Course Card Initialized');
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('Course Changed', changes);
  }

  ngOnDestroy(): void {
    console.log('Course Card Destroyed');
  }

  enroll() {
    this.enrollRequested.emit(this.course.id);
  }

}