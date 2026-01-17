import { Component, inject, OnInit } from '@angular/core';
import { Button } from "primeng/button";
import { RouterLink } from "@angular/router";
import { MegaMenuModule } from 'primeng/megamenu';
import { AvatarModule } from 'primeng/avatar';
import { AvatarGroupModule } from 'primeng/avatargroup';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-app-bar',
  imports: [Button, RouterLink, MegaMenuModule, AvatarGroupModule, AvatarModule],
  templateUrl: './app-bar.html',
  styleUrl: './app-bar.scss',
})
export class AppBar implements OnInit{
  auth = inject(AuthService);

  ngOnInit() {
    if (!this.auth.currentUser()) {
      this.auth.fetchCurrentUser().subscribe();
    }
  }
}
