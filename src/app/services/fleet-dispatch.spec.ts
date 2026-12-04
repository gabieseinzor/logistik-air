import { TestBed } from '@angular/core/testing';
import { FleetDispatch } from './fleet-dispatch';

describe('FleetDispatch', () => {
  let service: FleetDispatch;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FleetDispatch);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
