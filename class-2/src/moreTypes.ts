let response: any = "42";

let numericLength: number = (response as string).length;

type Book = {
    name: string
}

let bookString = '{"name":"Who moved my cheese"}'
let bookObject = JSON.parse(bookString) as Book;
console.log(bookObject);

const inputElement = document.getElementById("username") as HTMLInputElement


let value: any
value = "chai";
value = [1,2,3];
value = 2.5

value.toUpperCase()

let newvalue: unknown
newvalue = "chai";
newvalue = [1,2,3];
newvalue = 2.5
if (typeof newvalue === "string"){
    newvalue.toUpperCase();
}

try{

}catch(error){
    if ( error instanceof Error){
        console.log(error.message);
    }
}

const data: unknown = "Chai Aur Code";
const strData: string = data as string;

type Role = "admin" | "user" | "superadmin";


// Returns a non meaningful value!
function redirectBasedONRole(role: Role): void{
    if ( role === "admin") {
        console.log("Ridrecting to Admin Dashboard");
        return;
    }
    if ( role === "user") {
        console.log("Redirecting Back to User Dashboard");
        return;
    }
    role;
}

/// Never doesnot return, It is an infinetly running loop, (for exxample: It is sused for the webservers);
function neverReturn(): never{
    while (true){}
}