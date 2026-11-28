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