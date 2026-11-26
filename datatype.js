var orageprice = 20;
var chocolateprice=10;
var tomato = '20';

console.log(orageprice+parseInt(tomato));

console.log(typeof(chocolateprice));

var a = 4 - 'hellow';

console.log(a);

var a = 4 - parseInt('hellow');
console.log(a);

/* Remember:
- parseInt('25') → 25
- parseInt('25abc') → 25
- parseInt('abc25') → NaN
- parseInt('hello') → NaN */
