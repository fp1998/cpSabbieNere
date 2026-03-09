import { TestBed } from '@angular/core/testing';
import { HouseComponent } from './house-component';
import { MockCityService } from '../mock-city-service';
import { of } from 'rxjs';
import { City } from '../../model/entities';

describe('HouseComponent', () => {
  let component: HouseComponent;

  const mockCity = new City(
    1, 'TestCity', [],
    [
      { id: 1, x: 1, y: 1, name: 'A', address: 'a', assetType: 'FOOD' },
      { id: 2, x: 2, y: 2, name: 'B', address: 'b', assetType: 'FOOD' },
      { id: 3, x: 5, y: 5, name: 'C', address: 'c', assetType: 'FOOD' }
    ]
  );

  const mockService = { getCity: () => of(mockCity) };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: MockCityService, useValue: mockService }]
    });
    component = TestBed.runInInjectionContext(() => new HouseComponent());
    component.city = mockCity;
  });

  it('should return closest assets', () => {
    const result = component.getClosestAssets(0, 0, 'FOOD', 2);
    expect(result.length).toBe(2);
    expect(result[0].name).toBe('A');
    expect(result[1].name).toBe('B');
  });
});