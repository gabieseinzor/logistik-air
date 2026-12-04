import { Component, inject, computed } from '@angular/core';
import { FleetDispatchService } from './services/fleet-dispatch.service';
import { VehicleCardComponent } from './components/vehicle-card/vehicle-card';

@Component({
  imports: [VehicleCardComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  fleet = inject(FleetDispatchService);

  // colis qui n'ont pas encore de véhicule
  unassigned = computed(() => this.fleet.parcels().filter((p) => p.vehicleId === null));

  // colis rangés dans un véhicule donné
  parcelsOf(vehicleId: string) {
    return this.fleet.parcels().filter((p) => p.vehicleId === vehicleId);
  }

  // charge actuelle d'un véhicule, en kg
  loadOf(vehicleId: string): number {
    return this.parcelsOf(vehicleId).reduce((somme, p) => somme + p.weightKg, 0);
  }
}
