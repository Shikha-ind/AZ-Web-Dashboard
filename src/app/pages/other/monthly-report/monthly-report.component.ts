import { Component, OnInit } from '@angular/core';
import { MaterialModule } from '../../../material/material.module';
import { CommonModule } from '@angular/common';

interface RowType {
  region: string;
  initiated: number;
  closed: number;
  progress: number;
  urgent: number;
  quality: number;
  timeline: number;
}

@Component({
  selector: 'app-monthly-report',
  standalone: true,
  imports: [MaterialModule, CommonModule],
  templateUrl: './monthly-report.component.html',
  styleUrl: './monthly-report.component.css'
})
export class MonthlyReportComponent implements OnInit {
  displayedColumns: string[] = [
    'region',
    'initiated',
    'closed',
    'progress',
    'urgent',
    'quality',
    'timeline'
  ];

  tableData: RowType[] = [
    { region: 'US', initiated: 12, closed: 8, progress: 3, urgent: 2, quality: 1, timeline: 1 },
    { region: 'UK', initiated: 10, closed: 6, progress: 2, urgent: 1, quality: 2, timeline: 0 },
    { region: 'India', initiated: 14, closed: 10, progress: 1, urgent: 3, quality: 0, timeline: 2 }
  ];

  totals: Partial<Record<keyof Omit<RowType, 'region'>, number>> = {};
  percentages: Partial<Record<keyof Omit<RowType, 'region'>, string>> = {};

  isTotalRow: boolean = true;
  showTotalRow: boolean = true;
  //   isTotalRow: string[] = [];
  // showTotalRow: string[] = [];

  ngOnInit(): void {
    this.calculateTotals();
    this.calculatePercentages();

      this.isTotalRow = !this.isTotalRow;
      this.showTotalRow = !this.showTotalRow;
    // Optional: Toggle every 5 seconds between total and percentage row
    setInterval(() => {
      this.isTotalRow = !this.isTotalRow;
      this.showTotalRow = !this.showTotalRow;
    }, 5000);
  }

  calculateTotals(): void {
    const fields: (keyof Omit<RowType, 'region'>)[] = [
      'initiated', 'closed', 'progress', 'urgent', 'quality', 'timeline'
    ];

    fields.forEach(field => {
      this.totals[field] = this.tableData.reduce((sum, row) => sum + row[field], 0);
    });
  }

  calculatePercentages(): void {
    const fields: (keyof Omit<RowType, 'region'>)[] = [
      'initiated', 'closed', 'progress', 'urgent', 'quality', 'timeline'
    ];

    const totalRows = this.tableData.length;

    fields.forEach(field => {
      const total = this.tableData.reduce((sum, row) => sum + row[field], 0);
      this.percentages[field] = totalRows > 0
        ? ((total / (totalRows * 100)) * 10000).toFixed(1)
        : '0.0';
    });
  }
}
