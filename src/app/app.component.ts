import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RecordtableComponent } from './recordtable/recordtable.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RecordtableComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'bank';
}
