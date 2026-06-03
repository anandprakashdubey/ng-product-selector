import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductSelectionComponent } from './product/product-selection/product-selection.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ProductSelectionComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('ng-product-selector');
}
