import { Component, OnInit, inject } from '@angular/core';
import { AuthService } from '../../../services/auth-service';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { MessageModule } from 'primeng/message';
import { AppBar } from '../../../common-ui/app-bar/app-bar';
import { AvatarModule } from 'primeng/avatar';
import { AvatarGroupModule } from 'primeng/avatargroup';
import { ArticleCreates } from "../../../common-ui/article-creates/article-creates";

@Component({
  selector: 'app-profile',
  imports: [AppBar, AvatarModule, AvatarGroupModule, ButtonModule, CardModule, ProgressSpinnerModule, MessageModule, ArticleCreates],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile implements OnInit {
  auth = inject(AuthService);
  ngOnInit() {
    if (!this.auth.currentUser()) {
      this.auth.fetchCurrentUser().subscribe();
    }
  }
}
