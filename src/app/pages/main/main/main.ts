import { Component } from '@angular/core';
import { AppBar } from "../../../common-ui/app-bar/app-bar";
import { NewsList } from "./news-list/news-list";
import { SelectNews } from "./select-news/select-news";

@Component({
  selector: 'app-main',
  imports: [AppBar, NewsList, SelectNews],
  templateUrl: './main.html',
  styleUrl: './main.scss',
})
export class Main {
  
}
