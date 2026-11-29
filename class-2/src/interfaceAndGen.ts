interface Chai{
    flavour: string
    price: number
    milk ?: boolean
}
const masalaChai: Chai = {
    flavour: "masala",
    price: 30
};
interface Shop {
    readonly id: number,
    name: string
}
const s: Shop = {id: 1,name: "ChaiCode Caffe"}
interface DiscountCalculator{
    (price: number): number
}
const apply50: DiscountCalculator = (p) =>  p * 0.5;

// Interface defines only the datatype!
interface TeaMachine {
    start(price: number): void;
    stop(price: number): void;
}
const machine: TeaMachine = {
    start(){
        console.log("start");
    },
    stop(){
        console.log("Stop!");
    }
}

interface ChaiRatings{
    [flavour: string]: number
}
const ratings: ChaiRatings = {
    masala: 4.5,
    ginger: 4.5,
}

interface User {
    name:string
}
interface User {
    age: number
}
// Interfaces gets merged!
const u : User = {
    name: "Hitesh",
    age: 42,
}

interface A{ a: string};
interface B{ b: string};
interface C extends A,B {};