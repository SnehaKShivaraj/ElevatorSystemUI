import { Component } from '@angular/core';
import { Building } from './building/building';


@Component({
  selector: 'app-root',
  imports: [Building],
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone : true
})
export class App {
  protected title = 'elevator-system-ui';
}
