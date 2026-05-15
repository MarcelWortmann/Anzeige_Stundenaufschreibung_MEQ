import { NgTemplateOutlet } from "@angular/common";
import {
  Component,
  computed,
  inject,
  OnDestroy,
  OnInit,
  Signal,
} from "@angular/core";
import { DomSanitizer, SafeHtml } from "@angular/platform-browser";
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
} from "@angular/router";

import { filter } from "rxjs";

export interface NavElement {
  title: string;
  link?: string;
  icon: string;
  active?: boolean;
  children?: NavElement[];
}

@Component({
  selector: "app-sidebar",
  imports: [NgTemplateOutlet, RouterLink, RouterLinkActive],
  templateUrl: "./sidebar.html",
  styleUrl: "./sidebar.css",
})
export class SidebarComponent implements OnInit, OnDestroy {
  private readonly router = inject(Router);
  private readonly sanitizer = inject(DomSanitizer);

  collapsed = false;

  /** Developer: Add your navigation elements here */
  elements: NavElement[] = [];

  readonly visibleElements: Signal<NavElement[]> = computed(
    () => this.elements,
  );

  private readonly expandedKeys = new Set<string>();

  private mobileQuery: MediaQueryList | null = null;
  private readonly onViewportChange = (e: MediaQueryListEvent) => {
    this.collapsed = e.matches;
  };

  ngOnInit(): void {
    if (
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function"
    ) {
      this.mobileQuery = window.matchMedia("(max-width: 1023px)");
      this.collapsed = this.mobileQuery.matches;
      this.mobileQuery.addEventListener("change", this.onViewportChange);
    }

    this.syncActiveState(this.router.url);
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event) => {
        const url = (event as NavigationEnd).urlAfterRedirects.split("?")[0];
        this.syncActiveState(url);
      });
  }

  ngOnDestroy(): void {
    this.mobileQuery?.removeEventListener("change", this.onViewportChange);
  }

  isItemActive(el: NavElement): boolean {
    return el.link === this.router.url;
  }

  isActive(el: NavElement): boolean {
    if (!el.link) return false;
    const url = this.router.url.split("?")[0];
    const linkPath = el.link.split("?")[0];
    return url === linkPath || url.startsWith(linkPath + "/");
  }

  hasChildren(el: NavElement): boolean {
    return !!el.children && el.children.length > 0;
  }

  isExpanded(el: NavElement): boolean {
    return this.expandedKeys.has(this.keyOf(el));
  }

  isBranchActive(el: NavElement): boolean {
    if (this.isActive(el)) return true;
    if (!el.children) return false;
    return el.children.some((c) => this.isBranchActive(c));
  }

  toggle(el: NavElement, event: Event): void {
    event.stopPropagation();
    const key = this.keyOf(el);
    if (this.expandedKeys.has(key)) {
      this.expandedKeys.delete(key);
    } else {
      this.expandedKeys.add(key);
    }
  }

  onItemClick(el: NavElement, event: Event): void {
    if (this.hasChildren(el)) {
      if (this.collapsed) {
        this.collapsed = false;
        this.expandedKeys.add(this.keyOf(el));
        return;
      }
      this.toggle(el, event);
      return;
    }
    if (el.link) {
      const [path, queryString] = el.link.split("?");
      const queryParams = queryString
        ? Object.fromEntries(new URLSearchParams(queryString))
        : undefined;
      this.router.navigate([path], { queryParams }).catch(() => {
        window.location.href = path;
      });
    }
  }

  sanitizeIcon(svg: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(svg);
  }

  private keyOf(el: NavElement): string {
    return el.link ?? el.title;
  }


  private syncActiveState(currentUrl: string): void {
    const url = currentUrl.split("?")[0];
    const walk = (items: NavElement[]): boolean => {
      let branchMatched = false;
      for (const el of items) {
        const linkPath = el.link?.split("?")[0];
        const selfActive =
          !!linkPath && (url === linkPath || url.startsWith(linkPath + "/"));
        const childMatched = el.children ? walk(el.children) : false;
        el.active = selfActive;
        if (childMatched) this.expandedKeys.add(this.keyOf(el));
        if (selfActive || childMatched) branchMatched = true;
      }
      return branchMatched;
    };
    walk(this.elements);
  }

}
