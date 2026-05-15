import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header';
import { SidebarComponent } from './sidebar/sidebar';
import { NotificationComponent } from './notification/notification';
import { AnzeigeStundenaufschreibungMEQStore } from './store/AnzeigeStundenaufschreibungMEQ/AnzeigeStundenaufschreibungMEQ.store';
import { ThemeStore } from './store/theme/theme.store';

@Component({
  selector: 'app-root',
imports: [RouterOutlet, HeaderComponent, SidebarComponent, NotificationComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title = 'anzeige-stundenaufschreibung-meq-frontend';
  readonly store = inject(AnzeigeStundenaufschreibungMEQStore);
  private readonly themeStore = inject(ThemeStore);
}