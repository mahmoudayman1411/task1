//q1
let strNum = "123";
let sum = Number(strNum) + 7;
console.log(sum);
//////////////////////

//q2
function checkFalsy(value) {
  if (!value) {
    return "invalid";
  }
  return value;
}
console.log(checkFalsy(0));

/////////////////////////

//q3

for (let i = 0; i < 10; i++) {
  if (i % 2 == 0) {
    continue;
  }
  console.log(i);
}

////////////////////

//q4
let arrNums = [1, 2, 3, 4, 5];
console.log(arrNums.filter((num) => num % 2 == 0));

/////////////////////////

//q5

let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let mergedArr = [...arr1, ...arr2];
console.log(mergedArr);

/////////////////////////////

//q6

function getDay(num) {
  switch (num) {
    case 1:
      console.log("Sunday");
      break;
    case 2:
      console.log("Monday");
      break;
    case 3:
      console.log("Tuesday");
      break;
    case 4:
      console.log("Wednesday");
      break;
    case 5:
      console.log("Sunday");
      break;
    case 6:
      console.log("Thursday");
      break;
    case 7:
      console.log("Saturday");
      break;

    default:
      break;
  }
}

getDay(2);

////////////////////

//q7

let stringArr = ["a", "ab", "abc"];
let lengthArr = stringArr.map((str) => {
  return str.length;
});

console.log(lengthArr);

//////////////////////

//q8

function isDivisibleOn3And5(num){
if(num%3==0 && num%5==0){
  return "Divisible by both"
}else{
  return "not divisble"
}
}
console.log(isDivisibleOn3And5(15));

//////////////////////

//q9

const numSquare = (num)=> num**2
console.log(numSquare(5));

/////////////////////////////


//q10
function destructObject(person){

  const {name , age} =person
  return name + " is " + age + " years old"
}

console.log(destructObject({ name: "John", age: 25 }));



////////////////////



//q11
function sumParams(...params){
let sum =0
for (let i = 0; i < params.length; i++) {
  sum += params[i] 
}
return sum
}

console.log(sumParams(1,2,3,4,5));


////////////////////////


//q12

function returnPromise() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}
returnPromise().then((message) => {
  console.log(message);
});

////////////////////////

//q13

function getLargest(...nums) {
  return nums.reduce((max, curr) => {
    if (curr > max) {
      return curr;
    }
    return max;
  });
}
console.log(getLargest(1, 3, 7, 2, 4));


///////////////////////////

//q14

function returnKeys(obj){
return Object.keys(obj)
}

console.log(returnKeys({ name: "John", age: 30 }));


//////////////////////////


//q15

function splitString(str){
  return str.split(" ")
}

console.log(splitString("The quick brown fox"));
///////////////////////////////////