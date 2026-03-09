import { Injectable } from '@angular/core';
import { City } from '../model/entities';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MockCityService {
  
    city:City = new City
    (
        1,
        "Villasanta",
        [{id:1, x:5, y:5, address:'Via dei Tigli 10', capacity:200}],
        [
            {id:1, x:4, y:5, name:'Bar Sport', address:'Via dei Tigli 1', assetType:'FOOD'},
            {id:2, x:4, y:3, name:'Bar Carino', address:'Via dei Gatti 1', assetType:'FOOD'},
        ]
    );

    // observable di prova. qualunque id passo mi darà Villasanta
    getCity(id:number):Observable<City>{
        return of(this.city)
    }


}
