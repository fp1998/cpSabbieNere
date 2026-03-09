import { TestBed } from '@angular/core/testing';

import { MockCityService } from './mock-city-service';

describe('MockCityService', () => {

        let service: MockCityService;

        beforeEach(() => {
            TestBed.configureTestingModule({});
            service = TestBed.inject(MockCityService);
        });

        it('should be created', () => {
            expect(service).toBeTruthy();
        });

        it('should return Villasanta', () => {
            service.getCity(1).subscribe(city => {
                // non lo hanno chiamato assert per problemi di copyright
                expect(city.name).toBe('Villasanta');
            });
        });

        // sto gestando il metodo getClosestAsset
        it('closest to home is bar sport', ()=>{
            service.getCity(1).subscribe(city => {
                const closestAsset = city.getClosestAsset(5,5,'FOOD');
                expect(closestAsset?.name).toBe('Bar Sport');
            });
        });

});
