import { Routes } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { NotfoundComponent } from './components/notfound/notfound.component';
import { FounderMessageComponent } from './components/founder-message/founder-message.component';
import { TeamComponent } from './components/team/team.component';
import { FinancialsComponent } from './components/financials/financials.component';
import { DonorsComponent } from './components/donors/donors.component';
import { ContactComponent } from './components/contact/contact.component';
import { SupportComponent } from './components/support/support.component';
import { HomeComponent } from './components/home/home.component';

export const routes: Routes = [

    {title: "SSF | Home", path:'' , component: HomeComponent},
    {title: "SSF | Home", path:'home' , component: HomeComponent},
    {title: "Header", path:'header' , component: HeaderComponent},
    {title: "Founder's Message", path:'message' , component: FounderMessageComponent},
    {title: "Team", path:'team' , component: TeamComponent},
    {title: "Financials", path:'financials' , component: FinancialsComponent},
    {title: "Donors", path:'donors' , component: DonorsComponent},
    {title: "Contact", path:'contact' , component: ContactComponent},
    {title: "Donate", path:'support' , component: SupportComponent},
    {title: "Not Found", path:'**' , component: NotfoundComponent},

];
