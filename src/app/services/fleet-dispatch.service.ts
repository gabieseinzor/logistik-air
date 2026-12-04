import { Service, signal, computed } from '@angular/core';
import { MOCK_PARCELS, MOCK_VEHICLES } from '../../data/mock-logistics';
import { Parcel } from '../models/logistics.model';

@Service()
export class FleetDispatchService {
  readonly vehicles = signal(MOCK_VEHICLES);
  readonly parcels = signal<Parcel[]>(MOCK_PARCELS.map((p) => this.normalize(p)));
  readonly errorMessage = signal('');

  readonly remainingCount = computed(() => {
    return this.parcels().filter((p) => p.vehicleId === null).length;
  });

  readonly totalLoadKg = computed(() => {
    return this.parcels()
      .filter((p) => p.vehicleId !== null)
      .reduce((somme, p) => somme + p.weightKg, 0);
  });

  assignParcel(parcelId: string, vehicleId: string): void {
    const parcel = this.parcels().find((p) => p.id === parcelId);
    const vehicle = this.vehicles().find((v) => v.id === vehicleId);

    if (!parcel || !vehicle) {
      this.errorMessage.set('Affectation impossible : colis ou véhicule introuvable.');
      return;
    }

    const currentLoad = this.parcels()
      .filter((p) => p.vehicleId === vehicleId)
      .reduce((somme, p) => somme + p.weightKg, 0);

    if (currentLoad + parcel.weightKg > vehicle.maxPayloadKg) {
      this.errorMessage.set(
        `${vehicle.name} est plein : ${currentLoad + parcel.weightKg} kg pour ${vehicle.maxPayloadKg} kg maximum.`,
      );
      return;
    }

    this.errorMessage.set('');
    this.parcels.update((list) => list.map((p) => (p.id === parcelId ? { ...p, vehicleId } : p)));
  }

  unassignParcel(parcelId: string): void {
    this.parcels.update((list) =>
      list.map((p) => (p.id === parcelId ? { ...p, vehicleId: null } : p)),
    );
    this.errorMessage.set('');
  }

  private normalize(parcel: Parcel): Parcel {
    // le véhicule existe-t-il vraiment ?
    const vehicleExists = MOCK_VEHICLES.some((v) => v.id === parcel.vehicleId);
    const vehicleId = vehicleExists ? parcel.vehicleId : null;

    // poids invalide : on le ramène à 1 kg
    const weightKg = parcel.weightKg <= 0 || Number.isNaN(parcel.weightKg) ? 1 : parcel.weightKg;

    return { ...parcel, vehicleId, weightKg };
  }
}
