import { Component,inject } from '@angular/core';
import { ApplicationFormService } from '../../../../core/services/application-form.service';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { KeyValuePipe } from '@angular/common';
@Component({
  selector: 'app-social-links',
  imports: [ReactiveFormsModule,RouterLink,KeyValuePipe],
  templateUrl: './social-links.html',
  styleUrl: './social-links.css',
})
export class SocialLinks {
formService=inject(ApplicationFormService);
socialLinks=this.formService.applicationForm.controls.socialLinks;
}
