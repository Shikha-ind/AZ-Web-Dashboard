import { TestBed } from '@angular/core/testing';

import { WeeklyserviceService } from './weeklyservice.service';

describe('WeeklyserviceService', () => {
  let service: WeeklyserviceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WeeklyserviceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
