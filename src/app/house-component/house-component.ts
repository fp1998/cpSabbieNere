import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MockCityService } from '../mock-city-service';
import { Asset, City, House } from '../../model/entities';

@Component({
  selector: 'app-house-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './house-component.html',
  styleUrl: './house-component.css'
})
export class HouseComponent implements OnInit {

  private mockCity = inject(MockCityService);

  city!: City;
  selectedHouse!: House;

  ngOnInit(): void {
    this.mockCity.getCity(1).subscribe(c => {
      this.city = c;
      this.selectedHouse = c.houses[0];
    });
  }

  getClosestAssets(x: number, y: number, type: string, max: number): Asset[] {
    if (!this.city) return [];
    return this.city.assets
      .filter(a => a.assetType === type)
      .map(a => ({ asset: a, distance: Math.abs(a.x - x) + Math.abs(a.y - y) }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, max)
      .map(e => e.asset);
  }
}