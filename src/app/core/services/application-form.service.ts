import { Injectable, inject } from '@angular/core';
import {FormControl, FormGroup, NonNullableFormBuilder, Validators } from '@angular/forms';
import { ApplicationFormType, EducationForm, ExperienceForm } from './types/application-form.type';
@Injectable({
  providedIn: 'root',
})
export class ApplicationFormService {
  private fb = inject(NonNullableFormBuilder);
  applicationForm:FormGroup<ApplicationFormType>  = this.fb.group({
    personalInfo: this.fb.group({
      name: this.fb.group({
        firstName: ['', Validators.required],
        lastName:  ['', Validators.required]
      }),
      contact: this.fb.group({
        email: ['', [Validators.required,Validators.email]],
        phone: ['', Validators.required],
      }),
      address: this.fb.group({
        country: ['', Validators.required],
        city: [''],
        postalCode: [''],
      })
    }),
    education: this.fb.array<EducationForm>([]),
    experience: this.fb.array<ExperienceForm>([]),
    skills: this.fb.record<boolean>({}),
    socialLinks: this.fb.record<string>({}),
    preferences: this.fb.group({
      jobType: this.fb.group({
        onsite: [false],
        online: [false],
        hybrid: [false]
      }),
      expectedSalary:[''],
      relocation:[false],
    })
  });
  createEducation() {
    return this.fb.group({
      degree: ['', Validators.required],
      institute: ['', Validators.required],
      startYear: [''],
      endYear: ['']
    });
  }
  addEducation() {
    this.applicationForm.controls.education.push(this.createEducation());
  }
  removeEducation(index: number) {
    this.applicationForm.controls.education.removeAt(index);
  }
  createExperience(){
    return this.fb.group({
      company: ['', Validators.required],
      position: ['', Validators.required],
      startDate: [''],
      endDate: [''],
      currentlyWorking: [false]
    })
  }
  addExperience() {
    this.applicationForm.controls.experience.push(this.createExperience());
  }
  removeExperience(index: number) {
    this.applicationForm.controls.experience.removeAt(index);
  }
  addSkill(skill: string) {
    this.applicationForm.controls.skills.addControl(skill, new FormControl());
  }
  removeSkill(skill: string) {
    this.applicationForm.controls.skills.removeControl(skill);
  }
  addSocialLinks(platform: string) {
    this.applicationForm.controls.socialLinks.addControl(platform, new FormControl());
  }
  removeSocialLinks(platform: string) {
    this.applicationForm.controls.socialLinks.removeControl(platform);
  }
}


