import { TestBed } from '@angular/core/testing';

import { MonthlyserviceService } from './monthlyservice.service';

describe('MonthlyserviceService', () => {
  let service: MonthlyserviceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MonthlyserviceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
