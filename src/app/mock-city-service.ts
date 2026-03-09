import { Injectable } from '@angular/core';
import { City } from '../model/entities';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MockCityService {
  // Dati configurati per corrispondere all'output richiesto
  city: City = new City(
    1,
    "Villasanta",
    [{ id: 5, x: 5, y: 5, address: 'Via dei Tigli 1', capacity: 200 }],
    [
      { id: 1, x: 4, y: 5, name: 'Bar Sport', address: 'Via dei Tigli 1', assetType: 'FOOD' },
      { id: 3, x: 10, y: 10, name: 'Public Gym', address: 'Via Sport 2', assetType: 'FUN' },
      { id: 5, x: 2, y: 2, name: 'Stazione F.S', address: 'Piazza Stazione', assetType: 'TRANSPORT' },
      { id: 6, x: 6, y: 6, name: 'Farmacia1', address: 'Via Roma 5', assetType: 'MEDICINE' }
    ]
  );

  getCity(id: number): Observable<City> {
    return of(this.city);
  }
}