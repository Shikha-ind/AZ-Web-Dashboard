import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from '../../../../material/material.module';
import { WeeklyserviceService } from '../service/weeklyservice.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-weekly',
  standalone: true,
  imports: [ReactiveFormsModule, MaterialModule, CommonModule],
  templateUrl: './add-weekly.component.html',
  styleUrl: './add-weekly.component.css'
})
export class AddWeeklyComponent implements OnInit{
  regions: any[]= [];
  weeklyForm!: FormGroup;

  constructor(private fb: FormBuilder, private weeklyService: WeeklyserviceService,
        private dialogRef: MatDialogRef<AddWeeklyComponent>,
        @Inject(MAT_DIALOG_DATA) public data: any) {
    this.weeklyForm = this.fb.group({
      region: ['', Validators.required],
      project_count: [0, [Validators.required, Validators.min(0)]],
      quality_issue: [0, [Validators.required, Validators.min(0)]],
      timeline_issue: [0, [Validators.required, Validators.min(0)]],
      remark: [''],
      issue_description: [''],
      remediation_steps: [''],
      // report_month: ['', Validators.required],
      created_by: localStorage.getItem('User_email')
    });
  }

  ngOnInit(){
      this.weeklyService.getRegions().subscribe({
    next: data => this.regions = data,
    error: err => console.error('Failed to load regions', err)
  });
  }

  onSubmit() {
   if (this.weeklyForm.valid) {
    const formValue = this.weeklyForm.value;

    // Determine whether to create or update
    if (this.data?.wr_id) {
      this.weeklyService.updateWeekly(this.data.wr_id, formValue).subscribe({
        next: () => {
          alert('Issue updated successfully');
          this.dialogRef.close({ updated: true, updateIssue: formValue });
        },
        error: err => {
          console.error('Update failed:', err);
        }
      });
    } else {
      this.weeklyService.addWeekly(formValue).subscribe({
        next: () => {
          alert('Issue created successfully');
          this.dialogRef.close({ added: true });
        },
        error: err => {
          console.error('Create failed:', err);
        }
      });
    }
  }
  }

      onCancel(): void {
    this.dialogRef.close();
  }

}
