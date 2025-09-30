import { Component } from '@angular/core';
import { jwtDecode } from 'jwt-decode';
import { AddWeeklyComponent } from './add-weekly/add-weekly.component';
import { WeeklyserviceService, Weekly } from './service/weeklyservice.service';
import { MatDialog } from '@angular/material/dialog';
import { MaterialModule } from '../../../material/material.module';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-weekly-report',
  standalone: true,
  imports: [MaterialModule, CommonModule],
  templateUrl: './weekly-report.component.html',
  styleUrl: './weekly-report.component.css'
})
export class WeeklyReportComponent {
  allWeekly: any[] = [];
  filteredRisk: any[] = [];
  paginatedDocuments: any[] = [];
  selectedMonth: string = '';
  allMonth: Weekly[] = [];
  originalDocuments: any[] = [];
  selectedRegionDoc: any = null;

  displayedColumns: string[] = [
    'region',
    'project_count',
    'quality_issue',
    'timeline_issue',
    'remark'
  ];

  currentPage = 1;
  pageSize = 7;

  constructor(
    private weeklyService: WeeklyserviceService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    // Load data on component init
    this.loadData();
  }

  loadData(): void {
    this.weeklyService.getWeekly().subscribe({
      next: data => {
        this.allWeekly = data;
        this.originalDocuments = [...data];

        // Default to first region only if none is selected
        if (!this.selectedRegionDoc && this.allWeekly.length > 0) {
          this.selectedRegionDoc = this.allWeekly[0];
        }

        this.applyCombinedFilters();
      },
      error: err => {
        console.error('Failed to load weekly data:', err);
      }
    });
  }

  applySearchFilter(searchText: string): any[] {
    return this.originalDocuments.filter(doc =>
      (doc.region?.toLowerCase().includes(searchText) ||
        doc.project_count?.toString().toLowerCase().includes(searchText) ||
        doc.quality_issue?.toString().toLowerCase().includes(searchText) ||
        doc.timeline_issue?.toString().toLowerCase().includes(searchText) ||
        doc.remark?.toLowerCase().includes(searchText))
    );
  }

  applyMonthFilter(docs: any[]): any[] {
    if (!this.selectedMonth) return docs;

    return docs.filter(doc => {
      const docMonth = new Date(doc.created_at).toISOString().slice(0, 7);
      return docMonth === this.selectedMonth;
    });
  }

  applyCombinedFilters(searchText: string = ''): void {
    let filtered = this.applySearchFilter(searchText.trim().toLowerCase());
    filtered = this.applyMonthFilter(filtered);
    this.filteredRisk = filtered;

    this.currentPage = 1;
    this.applyPagination();
  }

  applyFilter(event: Event): void {
    const searchText = (event.target as HTMLInputElement).value;
    this.applyCombinedFilters(searchText);
  }

  filterByMonth(): void {
    this.applyCombinedFilters(); // uses last search text implicitly
  }

  applyPagination(): void {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.paginatedDocuments = this.filteredRisk.slice(start, end);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredRisk.length / this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.applyPagination();
    }
  }

  openAddRiskdialog(): void {
    const dialogRef = this.dialog.open(AddWeeklyComponent, {
      width: '900px',
      data: {}
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result?.added) {
        this.loadData();
      }
    });
  }

  opendocEditDialog(selectedDoc: any): void {
    const dialogRef = this.dialog.open(AddWeeklyComponent, {
      width: '700px',
      data: selectedDoc
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result?.updated) {
        this.loadData();
      }
    });
  }

  selectRegion(doc: any): void {
    this.selectedRegionDoc = doc;
  }

  isTeamLeadOrPM(): boolean {
    const token = localStorage.getItem('token');
    if (!token) return false;

    try {
      const decoded: any = jwtDecode(token);
      return ['Team Lead', 'Project Manager'].includes(decoded.role);
    } catch (error) {
      console.error('Invalid token:', error);
      return false;
    }
  }
}
