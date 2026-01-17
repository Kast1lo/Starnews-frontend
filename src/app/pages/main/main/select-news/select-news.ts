import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SelectButtonModule } from 'primeng/selectbutton';


@Component({
  selector: 'app-select-news',
  imports: [SelectButtonModule, FormsModule],
  templateUrl: './select-news.html',
  styleUrl: './select-news.scss',
})
export class SelectNews {
options: any[] = [
    { label: 'Все', value: 1 },
    { label: 'The Wall Street Journal', value: 2 },
    { label: 'New York Times', value: 3 },
    { label: 'BBS', value: 4 },
    { label: 'The Telegraf', value: 5 },
    { label: 'Новости от пользователей', value: 6 }
  ];
  selectedValues: number = 1;
}
