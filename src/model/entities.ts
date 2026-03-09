export interface House{
    id?:number;
    x:number;
    y:number;
    address:string;
    capacity:number;
}

export interface Asset{
    id?:number;
    assetType:'FOOD' | 'MEDICINE' | 'CLINIC' | 'SECURITY' | 'EDUCATION' | 'FUN' | 'TRANSPORT';
    x:number;
    y:number;
}

