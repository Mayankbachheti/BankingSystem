import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { txns } from '../bank';

@Component({
  selector: 'app-recordtable',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './recordtable.component.html',
  styleUrl: './recordtable.component.css'
})
export class RecordtableComponent {
  tx = txns;
  ftx = txns;
  selectedDate = "";

  filterByDate() {
    if (this.selectedDate=="") return;
    this.ftx = this.tx.filter(t => t.date == this.selectedDate);
  }

  sortByAmount() {
    this.ftx = this.ftx.sort((a, b) => a.amount - b.amount);
  }
}
