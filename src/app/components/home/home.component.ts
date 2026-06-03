import { Component, HostListener } from '@angular/core';
import { FounderMessageComponent } from '../founder-message/founder-message.component';
import { TeamComponent } from '../team/team.component';
import { FinancialsComponent } from '../financials/financials.component';
import { DonorsComponent } from '../donors/donors.component';
import { ActivitiesComponent } from '../activities/activities.component';
import { FuturePlansComponent } from '../future-plans/future-plans.component';
import { SupportComponent } from '../support/support.component';
import { ContactComponent } from '../contact/contact.component';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeaderComponent,FounderMessageComponent, TeamComponent, FinancialsComponent, DonorsComponent, ActivitiesComponent, FuturePlansComponent, SupportComponent, ContactComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
