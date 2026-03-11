import { FormArray, FormControl, FormGroup, FormRecord } from "@angular/forms";
export type ApplicationFormType = {
    personalInfo: FormGroup<{
        name: FormGroup<{
            firstName: FormControl<string>;
            lastName: FormControl<string>;
        }>;
        contact: FormGroup<{
            email: FormControl<string>;
            phone: FormControl<string>;
        }>;
        address: FormGroup<{
            country: FormControl<string>;
            city: FormControl<string>;
            postalCode: FormControl<string>;
        }>;
    }>;
    education: FormArray<EducationForm>;
    experience: FormArray<ExperienceForm>;
    skills: FormRecord<FormControl<boolean>>;
    socialLinks: FormRecord<FormControl<string>>;
    preferences: FormGroup<{
        jobType: FormGroup<{
            onsite: FormControl<boolean>;
            online: FormControl<boolean>;
            hybrid: FormControl<boolean>;
        }>;
        expectedSalary: FormControl<string>;
        relocation: FormControl<boolean>;
    }>;
}

export type EducationForm = FormGroup<{
    degree: FormControl<string>;
    institute: FormControl<string>;
    startYear: FormControl<string>;
    endYear: FormControl<string>;
}>;
export type ExperienceForm = FormGroup<{
    company: FormControl<string>;
    position: FormControl<string>;
    startDate: FormControl<string>;
    endDate: FormControl<string>;
    currentlyWorking: FormControl<boolean>;
}>;
