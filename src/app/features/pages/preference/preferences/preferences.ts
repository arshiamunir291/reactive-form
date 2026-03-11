import { Component,inject } from '@angular/core';
import { ApplicationFormService } from '../../../../core/services/application-form.service';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-preferences',
  imports: [ReactiveFormsModule,RouterLink],
  templateUrl: './preferences.html',
  styleUrl: './preferences.css',
})
export class Prefernces {
formService=inject(ApplicationFormService);
form=this.formService.applicationForm.controls.preferences;
}
