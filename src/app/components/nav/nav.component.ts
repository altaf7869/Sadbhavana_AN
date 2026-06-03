import { Component, HostListener } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RouterLink, RouterLinkActive } from '@angular/router'
declare var bootstrap: any;
 
@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [RouterOutlet,RouterLink, RouterLinkActive],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css'
})
export class NavComponent {
 isScrolled = false;

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    this.isScrolled = window.pageYOffset > 50;
  }
  
  closeNavbar() {
  const navCollapse = document.getElementById('navContent');

  if (navCollapse) {
    const bsCollapse =
      bootstrap.Collapse.getInstance(navCollapse) ||
      new bootstrap.Collapse(navCollapse, {
        toggle: false
      });

    bsCollapse.hide();
  }
}

}
