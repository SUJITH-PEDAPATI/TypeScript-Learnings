
type ChaiOrder = {
    type: string;
    sugar: number;
    strong: boolean;
};

function makeChai(order: ChaiOrder){
    console.log(order);
}
function serveChai(order: ChaiOrder){
    console.log(order);
}

type TeaRecipe = {
    water: number;
    milk: number;
}

class MasalaChai implements TeaRecipe {
    water = 100;
    milk = 50;
}

interface Cupsize {
    size: "small"|"large";
}
class Chai implements Cupsize {
    size: "small" | "large" = "large";
}

interface Response {
    ok: true | false;
}
class MyRes implements Response{
    ok: boolean = true;
}

type TeaType = "masala" | "ginger" | "lemon";
function orderChai(t: TeaType){
    console.log(t);
}

type BaseChai = {teaLeaves: number};
type Extra = { masala: number};
type masalaChai = BaseChai & Extra;
const cup: masalaChai = {
    teaLeaves: 2,
    masala : 1,
}

type User = {
    username: string;
    bio?: string
}
const u1: User = {username: "hitesh"};
const u2: User = {username: "Hitesh",bio: "Hitesh.ai"};
type Config = {
    readonly appName: string
    version: number
}
const cfg:Config = {
    appName: "Masterji",
    version: 1
}

// cfg.appName = "Chai Code"; ---> GIves error because it contains of only the readonly type!