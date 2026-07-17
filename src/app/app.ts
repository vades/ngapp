import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  SngLayoutSidebarProvider,
  SngLayoutSidebar,
  SngLayoutSidebarHeader,
  SngLayoutSidebarContent,
  SngLayoutSidebarTrigger,
  SngLayoutSidebarInset,
  SngLayoutSidebarGroup,
  SngLayoutSidebarGroupContent,
  SngLayoutSidebarMenu,
  SngLayoutSidebarMenuItem,
  SngLayoutSidebarMenuButton,
  SngLayoutSidebarRail,
  type LayoutSidebarCollapsible,
} from '@sng/layout';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    SngLayoutSidebarProvider,
    SngLayoutSidebar,
    SngLayoutSidebarHeader,
    SngLayoutSidebarContent,
    SngLayoutSidebarTrigger,
    SngLayoutSidebarInset,
    SngLayoutSidebarGroup,
    SngLayoutSidebarGroupContent,
    SngLayoutSidebarMenu,
    SngLayoutSidebarMenuItem,
    SngLayoutSidebarMenuButton,
    SngLayoutSidebarRail,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('ngapp');
  collapseMode = signal<LayoutSidebarCollapsible>('icon');
}
