import { Routes } from "@angular/router";
import { PersonalInfo } from "./pages/personal-info/personal-info/personal-info";
import { Education } from "./pages/education/education/education";
import { Experience } from "./pages/experience/experience/experience";
import { Skills } from "./pages/skills/skills/skills";
import { SocialLinks } from "./pages/social-links/social-links/social-links";
import { Prefernces } from "./pages/preference/preferences/preferences";
import { Review } from "./pages/review/review/review";


export const JOB_APPLICATION_ROUTES:Routes=[
    {
        path:'personal-info',
        component:PersonalInfo
    },
    {
        path:'education',
        component:Education
    },
    {
        path:'experience',
        component:Experience
    },
    {
        path:'skills',
        component:Skills
    },
    {
        path:'social-links',
        component:SocialLinks
    },
    {
        path:'preferences',
        component:Prefernces
    },
    {
        path:'review',
        component:Review
    },
    {
        path:'',
        redirectTo:'personal-info',
        pathMatch:'full'
    }
];