// class Chai {
//     flavour: string;
//     price: number

//     constructor(flavour: string){
//         this.flavour = flavour;
//         console.log(this); // this ==> references to the new object!
//     }
// }
// const masalaChai = new Chai()
// masalaChai.flavour = "masala";


class Chai {
    public flavour: string = "Masala"
    private secretIngredients = "Cardamom" // Accessible only insde the classs!
    reveal(){
        return this.secretIngredients
    }
    
}

class Shop {
    protected shopName = "Chai Corner" // Accessible only insdie the class and only for those which inherit this class!
}
class Branch extends Shop {
    getName () {
        return this.shopName;
    }
}
class Wallet{
    #balance = 100;
    getBalance(){
        return this.#balance
    }
}
const w = new Wallet();
// const c = new Chai();
// class Cup{
//     readonly capacity: number = 250;
//     constructor(capacity: number){
//         this.capacity = capacity
//     }
// }

class ModernChai {
    private _sugar = 2;
    get sugar(){
        return this._sugar
    }
    set sugar(value: number){
        if (value > 5) throw new Error("Too Sweet!");
        this._sugar = this._sugar;
    }
}

const c = new ModernChai();
c.sugar = 3;
class EkChai {
    static shopName = "ChaiCOde Caffe"
    constructor(public flavour: string){}
}
console.log(EkChai.shopName);

abstract class Drink{
    abstract make(): void
}

class MyChai extends Drink{
    make(){
        console.log("Brewing Chai");
    }
}

class Heater{
    heat(){}
}
class ChaiMaker{
    constructor(private heater: Heater){}
    make(){
        this.heater.heat
    }
}