
//kono data kon index e ache index of shei data
let students = ['a' , 'b' , 'c ', 'd' , 'e'];

console.log(students);

console.log(students.indexOf('d'));

//length

console.log(students.length);

//all data

for(var i = 0;i<students.length; i++){
    console.log(students[i]);
}

//if array is empty or something is there

const fruit = ['a','b','c'];
console.log(Array.isArray(fruit));

students.reverse();

//fill an array
//in const array you can not reassign the entire array

const numbers = [1,2,3,4,5,6];

numbers.fill('fass');

console.log(numbers);



let nestedArray = [[10,20],[30,40],[50,60]];

for(let i = 0;i<nestedArray.length;i++){

    for(let j=0;j<nestedArray[i].length;j++){


        console.log(nestedArray[i][j]);
    }
    console.log('\n');
}

//nested to single
const newarray = nestedArray.flat();
console.log(newarray);

//can store multiple things at a time

const infos =['shameem', 2, true, undefined, null];

console.log(infos);



//push && pop is like array c++
//adding beginning of an array

const number = [1,2,3,4];

number.unshift(100);
console.log(number);

//includes

console.log(number.includes(2));


//splice() removing and replacin one to multiple elements

const number2 = [1,2,3,4,5,6,7];

number2.splice(2,2);
console.log(number2);

//splice insert can be replaced but need to give 1 in middle

number2.splice(2,0,100);console.log(number2);

const numbers20 = [40, 5, 100, 25];

numbers20.sort((a, b) => a - b);

console.log(numbers20);

//iteration of array

const a =[12,34,54,5,34,545,4];
for(const b of a){
    console.log(b);
}