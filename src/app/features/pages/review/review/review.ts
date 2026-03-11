import { Component,inject } from '@angular/core';
import { ApplicationFormService } from '../../../../core/services/application-form.service';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { JsonPipe } from '@angular/common';
@Component({
  selector: 'app-review',
  imports: [ReactiveFormsModule,RouterLink,JsonPipe],
  templateUrl: './review.html',
  styleUrl: './review.css',
})
export class Review {
formService=inject(ApplicationFormService);
data=this.formService.applicationForm.getRawValue();
submit(){
  console.log(this.data);
}
}
