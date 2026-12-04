import { TestBed } from '@angular/core/testing';
import { FleetDispatchService } from './fleet-dispatch.service';

describe('FleetDispatchService', () => {
  let service: FleetDispatchService;

  beforeEach(() => {
    service = TestBed.inject(FleetDispatchService);
  });

  it('affecte un colis et met à jour le poids total', () => {
    const avant = service.totalLoadKg();
    // PKG-103 pèse 5 kg
    service.assignParcel('PKG-103', 'e-van');
    expect(service.totalLoadKg()).toBe(avant + 5);
  });

  it('refuse un dépassement de charge', () => {
    // 200 kg, trop lourd pour le Cargo-Bike (150 kg max)
    service.parcels.update((list) => [
      ...list,
      { id: 'PKG-LOURD', recipient: 'Test', weightKg: 200, vehicleId: null },
    ]);

    service.assignParcel('PKG-LOURD', 'cargo-bike');

    // un message d'erreur apparaît et le colis reste non affecté
    expect(service.errorMessage()).not.toBe('');
    expect(service.parcels().find((p) => p.id === 'PKG-LOURD')?.vehicleId).toBe(null);
  });

  it('ramène un poids invalide à 1 kg', () => {
    // PKG-104 avait -10 kg dans les données
    const colis = service.parcels().find((p) => p.id === 'PKG-104');
    expect(colis?.weightKg).toBe(1);
  });
});
