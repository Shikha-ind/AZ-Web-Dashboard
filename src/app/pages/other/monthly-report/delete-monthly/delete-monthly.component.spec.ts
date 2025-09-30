import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteMonthlyComponent } from './delete-monthly.component';

describe('DeleteMonthlyComponent', () => {
  let component: DeleteMonthlyComponent;
  let fixture: ComponentFixture<DeleteMonthlyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeleteMonthlyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeleteMonthlyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
