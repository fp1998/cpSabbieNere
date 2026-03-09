import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HouseComponent } from './house-component/house-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HouseComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('cp');
}
