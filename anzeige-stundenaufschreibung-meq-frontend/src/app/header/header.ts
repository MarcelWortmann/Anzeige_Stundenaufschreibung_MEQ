import { Component } from "@angular/core";

export interface NavItem {
  label: string;
  url: string;
  iconPath: string;
}

@Component({
  selector: "app-header",
  imports: [],
  templateUrl: "./header.html",
  styleUrl: "./header.css",
})
export class HeaderComponent {

  /** Developer: Add your navigation items here */
  navItems: NavItem[] = [];
}
