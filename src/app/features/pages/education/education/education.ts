import { Component ,inject} from '@angular/core';
import { ApplicationFormService } from '../../../../core/services/application-form.service';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-education',
  imports: [ReactiveFormsModule,RouterLink],
  templateUrl: './education.html',
  styleUrl: './education.css',
})
export class Education {
formService=inject(ApplicationFormService);
education=this.formService.applicationForm.controls.education;
}
