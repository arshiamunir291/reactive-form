import { Component ,inject} from '@angular/core';
import { ApplicationFormService } from '../../../../core/services/application-form.service';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { KeyValuePipe } from '@angular/common';
@Component({
  selector: 'app-skills',
  imports: [ReactiveFormsModule,RouterLink,KeyValuePipe],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
formService=inject(ApplicationFormService);
skills=this.formService.applicationForm.controls.skills;
}
