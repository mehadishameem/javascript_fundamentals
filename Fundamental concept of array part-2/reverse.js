const numbers = [1,2,3,4,5,6,7,8,9,4,56,5,65,6];
console.log(numbers)

//reverse change in array

numbers.reverse();
console.log(numbers);

const rev_numbers = [];
const unsift_numbers = [];
for(const num of numbers){
    rev_numbers.push(num);
    unsift_numbers.unshift(num);

}
console.log(rev_numbers);
console.log(unsift_numbers);