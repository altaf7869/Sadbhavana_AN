import { Component } from '@angular/core';

@Component({
  selector: 'app-founder-message',
  standalone: true,
  imports: [],
  templateUrl: './founder-message.component.html',
  styleUrl: './founder-message.component.css'
})
export class FounderMessageComponent {
  selectedLang = 'gu';

  toggleLang(lang: string): void {
    this.selectedLang = lang;
  }
}
