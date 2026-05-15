import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { ThemeStore, ThemeMode } from "../store/theme/theme.store";

@Component({
  selector: "app-einstellungen",
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: "./einstellungen.html",
  styleUrl: "./einstellungen.css",
})
export class EinstellungenComponent {
  readonly themeStore = inject(ThemeStore);

  readonly themeOptions: { value: ThemeMode; label: string }[] = [
    { value: "light", label: "Hell" },
    { value: "dark", label: "Dunkel" },
    { value: "system", label: "System" },
  ];

  selectTheme(mode: ThemeMode): void {
    this.themeStore.setMode(mode);
  }

}
