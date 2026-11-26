/***

Ticket fare Calculator
    - Children (age < 10): free
    - Students get a 50% discount
    - Senior citizens (age >= 60) gets a 15% Discount
    - Otherwise Regular ticket fare 800 tk
*/


let age = 65;

const isStudent = true;
let ticketFare = 500;

if(age<10){
    console.log('free ticket');

}else if(isStudent){
    console.log('ticket price', ticketFare-ticketFare*50/100);
}else if(age>= 60){
    console.log('ticket parice', ticketFare-ticketFare*15/100);
}else{
    console.log('Regualr ticket fare:',ticketFare, 'tk');
}

