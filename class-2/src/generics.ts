// Makes the code reusable for different data types. It is a way to create a component that can work over a variety of types rather than a single one. It allows users to consume these components and use their own types.
function wrapInArray<T>(item: T): T[]{
    return [item];
}
wrapInArray("masala");
wrapInArray(12);
wrapInArray({flavour: "Ginger"});
function pair<A,B>(a:A,b:B):[A,B] {
    return [a,b]; // cannot return [b,a]
}

pair("Masala","Test");

interface Box<T> {
    content: T
}

const numberBox: Box<number> = {content: 10};
const numberBoxCup: Box<string> = {content: "10"};
interface ApiPromise<T>{
    status: number,
    data: T
}

const res: ApiPromise<{flavour: string}> = {
    status: 200,
    data: { flavour: "masala"}
}