// const dai = 4;
// const rong = 5;
// const dienTich = dai * rong;
// console.log (`Dien tich la (${dai} * ${rong}) = ${dienTich}`);

function tinhDienTich (dai,rong) {
    const dienTich = dai * rong;
    //console.log (`Dien tich la (${dai} * ${rong}) = ${dienTich}`);
    return dienTich;
}
console.log(tinhDienTich(5, 10));
console.log(tinhDienTich(7, 8)); 
tinhDienTich(5, 10)

// a % 2 ===0 
// a %2 !===0;
function kiemTraSoChanLe (a) {
    if (a % 2 === 0) {
        return "So chan";
    } else {
        return "So le";
    }
}
console.log(kiemTraSoChanLe(4));
console.log(kiemTraSoChanLe(5));