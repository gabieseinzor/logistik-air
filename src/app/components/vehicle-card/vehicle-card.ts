import { Component, input, output } from '@angular/core';
import { Parcel, Vehicle } from '../../models/logistics.model';

@Component({
  selector: 'app-vehicle-card',
  templateUrl: './vehicle-card.html',
})
export class VehicleCardComponent {
  vehicle = input.required<Vehicle>();
  parcels = input.required<Parcel[]>();
  currentLoad = input.required<number>();
  parcelRemoved = output<string>(); // envoie l'id du colis au parent

  remove(id: string): void {
    this.parcelRemoved.emit(id);
  }
}
