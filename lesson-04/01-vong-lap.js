

// for(let i =0; i < 10; i++)
//     {
// 	    if( i==5) {
// 			break; //thoát khỏi vòng lặp khi i =5
        
// 		}
			
// 		console.log(i);
// }


const numbers = [1,10, 3,8,9,11];
let firstEven = null;
console.log (numbers.length);
for (let i =0; i < numbers.length; i++) {
	const num = numbers[i];
	if (num % 2 === 0) {
		firstEven = num;
		break; /// Dừng ngay sau khi tìm thấy
	}
	console.log (`So ${num} không phải là số chẵn`);
	
}
console.log(`Số chẵn đầu tiên là:${firstEven}`);

for(let i =0; i < 10; i++)
    {
	    if( i=== 5) {
			continue; //chạy đến khi nào i =5 thì quả qua i=5 và tiếp tục tiếp vòng lặp
        
		}
			
		console.log(i);
}

const scores = [78,80,84,98,100];
for(let i =0; i < scores.length; i++) {
	const score = scores[i];
	if (score < 82) {
		continue;
	}
	console.log(score);

}