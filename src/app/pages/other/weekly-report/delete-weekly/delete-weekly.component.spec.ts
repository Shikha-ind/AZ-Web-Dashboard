import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteWeeklyComponent } from './delete-weekly.component';

describe('DeleteWeeklyComponent', () => {
  let component: DeleteWeeklyComponent;
  let fixture: ComponentFixture<DeleteWeeklyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeleteWeeklyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeleteWeeklyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
