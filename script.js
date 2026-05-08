
//sum of first numbers
let first = 5;
let sumOfFirst = 0;
for (let a = 1; a<= first ; a++){
    sumOfFirst = sumOfFirst + a;
}
console.log("sum of first Number :", sumOfFirst);





// no of digit 
let Num = 153;
let textNum = Num.toString();
let totalSum =0;
for(let i=0; i<textNum.length;i++){
    let digitString =textNum[i];
    let digit = Number(digitString);
    totalSum += digit;
}
console.log("the number of digit :" ,totalSum);

// table of Num =153 
console.log("the multiplication table of Num:");
    for (let j = 1; j <= 10; j++) {
        let mul = Num * j;
        console.log(mul);
    }


//if its prime where num = 153
let isPrime = true; //pre assuming
if(Num <= 1){
    isPrime = false;
}
else{
    for (let k = 2; k <Num ; k++){
        if (Num % k === 0){
            isPrime = false;
            break;
        }
    }
}

if (isPrime){
    console.log( Num + "is a Prime Number.")
}else{
    console.log( Num + "is a not Prime Number.")  
}

// no of armstrong where Num = 153
let Answer = 0 ;
let power = textNum.length;
for(let b = 0; b <textNum.length ; b++){
    let digit1 = Number(textNum[b]);
    Answer = Answer + (digit1 ** power);
}

if(Answer === Num){
    console.log(Num + " is an Armstrong Number");
    
} else{
    console.log(Num + " is not an Armstrong Number");  
}



// factor of Num= 153
let factors = "";
console.log("the factor of " +Num + "are");

for(let c = 1 ; c <= Num ; c++){
    if (Num % c === 0){
        factors = factors +  c + ",";
    }
}

console.log(factors);





// let Num2 = 153;
// let textNum2 = Num2.toString();
// let power = textNum2.length;
// let sum=0;

// // console.log(power);
// for(){

// }
