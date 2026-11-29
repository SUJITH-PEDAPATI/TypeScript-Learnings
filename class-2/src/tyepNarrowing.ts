function getChai(kind: string|number){
    if (typeof kind === 'string'){
        return `Making ${kind} chai....`;
    }
    return `Chai Order: ${kind}`
}

function serverCHai(msg?: string){
    if(msg) return `Serving : ${msg}`;
    return `Serving Default Masala Chai`;
}

function orderChai(size: "small"|"medium"|"large"|number){
    if ( size === "small") return `Small CUtting Chai`;
    if ( size === "medium" || size === 'large') return `Making Extra Chai`;
    return `Chai Order: ${size}`;
}

class KulhadChai {
    server(){
        return `Serving Kulhad Chai!`
    }
}

class CuttingChai {
    server(){
        return `Serving Cutting Chai!`
    }
}
function server(chai: KulhadChai | CuttingChai){
    if(chai instanceof KulhadChai){
        return chai.server;
    }
}

type ChaiOrder = {
    type: string
    sugar: number
}

function isChaiOrder(obj: any): obj is ChaiOrder{
    return (
        typeof obj === "object" && 
        obj !==  null && 
        typeof obj.type === "string" &&
        typeof obj.sugar === "number"
    )
}

function serverOrder(item: ChaiOrder | string) {
    if ( isChaiOrder(item) ){
        return `Serving ${item.type} chai with ${item.sugar} sugar.`
    }
    return `Serving Custom chai: ${item}`
}

type MasalaChai = {
    type: "masala";
    spiceLevel: number
}
type GingerCHai = {
    type: "ginger";
    amount: number
}
type elachiChai = {
    type: "elachi";
    aroma: number
}

type Chai = MasalaChai | GingerCHai | elachiChai;
function MakeChai(order: Chai){
    switch(order.type){
        case "masala":
            return `Masala CHai`;
            break;
        case "ginger":
            return `ginger CHai`;
            break;
        case "elachi":
            return `elachi CHai`;
            break;
        default:
            break;
    }
}

function brew(order: MasalaChai| GingerCHai){
    if ( "spicelevel" in order){
        //
    }
}
function isStringArray(arr: unknown): arr is string[]{
    return (
        Array.isArray(arr) &&
        arr.every(item => typeof item === "string")
    )
}