import { Component,inject } from '@angular/core';
import { ApplicationFormService } from '../../../../core/services/application-form.service';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-experience',
  imports: [ReactiveFormsModule,RouterLink],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
formService=inject(ApplicationFormService);
experience=this.formService.applicationForm.controls.experience;
}
