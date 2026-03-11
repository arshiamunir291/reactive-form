import { Component,inject } from '@angular/core';
import { ApplicationFormService } from '../../../../core/services/application-form.service';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-personal-info',
  imports: [ReactiveFormsModule,RouterLink],
  templateUrl: './personal-info.html',
  styleUrl: './personal-info.css',
})
export class PersonalInfo {
 formService=inject(ApplicationFormService);
 form=this.formService.applicationForm.controls.personalInfo;
}
