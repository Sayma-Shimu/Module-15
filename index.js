//forof loop-----------
/*
const fruits = ['orange', 'guava', 'banana', 'watermelon', 'mango', 'jack-fruit', 'ras-berry']

for (const fruit of fruits) {
    console.log(fruit);
    console.log('I like it.');
    
    
}
    */


// while loop---------------
/*
let number = 0;

while(number < 5){
console.log('looping');

// number = number + 1;
// number += 1;

number++;

}
*/

/*
let num = 50;

while(num <= 100){
    console.log(num);
    num++;
}
*/


// ----for loop----------
/*
let sum = 0;

for(let i = 11; i<=20; i++){
    sum = sum + i;
   
}
 console.log('sum of numbers from 11 to 20 is', sum);
  */


//  odd numbers-----------
/*
for(let i = 0; i<20; i++){
    if(i%2===1){
        console.log(i);
        
    }
}
    */

/*
for(let i = 0; i<20; i++){
    if(i % 2 !== 0){
        console.log(i);
        
    }
}

*/

/*
for(let i = 1; i<20; i=i+2){
    
        console.log(i);
 
}

*/


//give me the list numbers between 1 to 30 divisible by 5-----
/*
for(let i = 1; i<=30; i++){
    if(i%5 ===0){
        console.log(i);
        
    }
}
 */

/*
for(let i = 1; i<=30; i++){
    if(i%3 ===0 || i%5 ===0){
        console.log(i);
        
    }
}
    */

/*
for(let i = 1; i<=30; i++){
    if(i%3 ===0 && i%5 ===0){
        console.log(i);
        
    }
}
    */


// ----------use break---------------
// break:  I am done with this loop . loop end.

/*
for(let i = 1; i < 150; i++){
    console.log(i);

    if(i >= 15){
        break;
    }
    
}
console.log('life after break up');
*/

/*
let n = 54;
while (n > 25) {
    if (n < 50) {
        break;
    }

    console.log(n);
    n--;

}

*/


// use continue------------
// continue: skip rest of the code for this iteration---------

for(let i = 1; i < 10; i++){
    if(i % 2 === 0){
        continue;
    }
    console.log(i);
    
}