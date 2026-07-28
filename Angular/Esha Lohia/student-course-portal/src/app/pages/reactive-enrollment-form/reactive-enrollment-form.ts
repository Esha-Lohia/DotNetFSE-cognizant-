import { Component, OnInit } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { noCourseCode } from '../../validators/no-course-code.validator';
import { simulateEmailCheck } from '../../validators/email-check.validator';
@Component({
  selector: 'app-reactive-enrollment-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './reactive-enrollment-form.html',
  styleUrl: './reactive-enrollment-form.css'
})
export class ReactiveEnrollmentFormComponent implements OnInit {

  enrollForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {

this.enrollForm = this.fb.group({

  studentName: [
    '',
    [
      Validators.required,
      Validators.minLength(3)
    ]
  ],

  studentEmail: this.fb.control(
    '',
    [
      Validators.required,
      Validators.email
    ],
    [
      simulateEmailCheck
    ]
  ),

  courseId: [
    '',
    [
      Validators.required,
      noCourseCode
    ]
  ],

  preferredSemester: [
    'Odd',
    Validators.required
  ],

  agreeToTerms: [
    false,
    Validators.requiredTrue
  ],

  additionalCourses: this.fb.array([])

});
  }

  onSubmit() {
    

    console.log('Form Value:', this.enrollForm.value);

    // getRawValue() includes disabled controls
    // value excludes disabled controls

    console.log('Raw Value:', this.enrollForm.getRawValue());

  }
  get additionalCourses(): FormArray {

  // Getter keeps the template clean and avoids repeated casting.
  return this.enrollForm.get('additionalCourses') as FormArray;

}
addCourse() {
  this.additionalCourses.push(
    this.fb.control('', Validators.required)
  );
}

removeCourse(index: number) {
  this.additionalCourses.removeAt(index);
}

}