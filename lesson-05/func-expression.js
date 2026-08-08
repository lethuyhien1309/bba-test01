
//Func expresstion

//1
const hello = function (name) {
    return `Hello ${name}`;
}
console.log(hello('Hien'));

//2
const a = function (price, quanity, discount) {
    return price * quanity * discount;
}
console.log(`Giá trị: ${a(1, 2, 3)}`);

//Lambda func
//1
const hello_1 = (name1) => {
    
    console.log(`Hello:${name1}`);
    return name1;
};
hello_1('Hien');
