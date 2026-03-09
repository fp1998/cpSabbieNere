export interface House{
    id?:number;
    x:number;
    y:number;
    address:string;
    capacity:number;
}

export interface Asset{
    id?:number;
    name:string;
    address:string;
    assetType:'FOOD' | 'MEDICINE' | 'CLINIC' | 'SECURITY' | 'EDUCATION' | 'FUN' | 'TRANSPORT';
    x:number;
    y:number;
}

export class City{
    id:number;
    name:string;
    houses:House[];
    assets:Asset[];

    constructor(id:number,name:string,houses:House[],assets:Asset[]){
        this.id = id;
        this.name = name;
        this.houses = houses;
        this.assets = assets    
    }

    getClosestAsset(x:number,y:number, type:string):Asset | null{
        let closestAsset:Asset | null = null; 
        let minDistance = Infinity;
        this.assets.forEach(asset => {
            // manhattan norm
            const distance = Math.abs(asset.x - x) + Math.abs(asset.y - y);
            if (distance < minDistance && asset.assetType==type) {
                minDistance = distance;
                closestAsset = asset;
            }
        });
        return closestAsset;       
     }    
}
