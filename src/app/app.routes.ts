import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'apply',
        loadChildren:()=>import('./features/job-application.routes').then(m=>m.JOB_APPLICATION_ROUTES)
    },
    {
        path:'',
        redirectTo:'apply',
        pathMatch:'full'
    },
    {
        path:'**',
        redirectTo:'apply'
    }
];
