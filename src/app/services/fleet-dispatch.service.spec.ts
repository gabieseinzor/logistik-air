import { TestBed } from '@angular/core/testing';
import { FleetDispatchService } from './fleet-dispatch.service';

describe('FleetDispatchService', () => {
  let service: FleetDispatchService;

  beforeEach(() => {
    service = TestBed.inject(FleetDispatchService);
  });

  it('affecte un colis et met à jour le poids total', () => {
    const avant = service.totalLoadKg();
    service.assignParcel('PKG-103', 'e-van');
    expect(service.totalLoadKg()).toBe(avant + 5);
  });
});
