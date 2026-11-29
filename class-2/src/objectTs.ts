const chai = {
    name: "Masala Chai",
    price: 20,
    isHot: true,
}

let tea: {
    name: string;
    price: number;
    isHot: boolean
}

tea = {
    name: "Ginger Tea",
    price: 25,
    isHot: true
}

type Tea = {
    name: string;
    price: number;
    ingredients: string[]
}
const adrakChai: Tea = {
    name: "Adrak Chai",
    price: 25,
    ingredients: ["Ginger","Tea Leaves"]
}
type Cup = {size: string};
let smallCup: Cup = {size: "200ml"}
let bigCup = {size: "500ml", material: "steel"};
smallCup = bigCup


type Brew = {brewTime: number}
const coffee = {brewTime: 5, beans: "Arabica"};
const chaiBrew: Brew = coffee
type User = {
    username: string;
    password: string
}

const u: User = {
    username: "ChaiCode",
    password: "123"
}

type Item = {
    name: string,
    quantity: number
}
type Address = {
    street: string,
    quantity: number
}

type Order = {
    id: string;
    Items: Item[];
    address: Address
}

// type Chai = {
//     name: string;
//     price: number;
//     isHot: boolean
// }

// If Partial is Used ==> then all the fields like the name,price,isAvailable becomes optional
// const updateChai = (updates: Partial<Chai>) => {
//     console.log("Updating Chai with", updates);
// }
// updateChai({price: 25})
// updateChai({isHot: false})
// updateChai({});

// type ChaiOrder = {
//     name?:string;
//     quantity?: number;
// }

// Similarly the Required is opposite to the Partial, it makes all the name,quantity to be mandatory!
// const placeOrder = (order: Required<ChaiOrder>) => {
//     console.log(order);
// }

// placeOrder({
//     name: "Masala Chai",
//     quantity: 2
// });

type Chai = {
    name: string,
    price: number;
    isHot: boolean;
    ingredients: string[]
}

// Pick ==> Picks any two specific properties from an existing type
type BasicChaiInfo = Pick<Chai,"name"|"price">;
const chaiInfo: BasicChaiInfo = {
    name: "lemon Tea",
    price: 30
}