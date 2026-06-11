// assignment
//  solution 1.

for(let decreaseCount = 10; decreaseCount >=1; decreaseCount-- ){
    console.log(decreaseCount)
    // the number will start count from 10 to 9 and so on decreasingly
}
console.log("Blast of at the end")

// solution 2

let sum = 0;
for(let num = 0; num <= 20; num ++){
    sum = sum + num;
    // this add 0+1+2 = 3 and so on, 
    // if we log the sum inside the block it will
    //  show the iteration of each step,
    // we don't need the iteration of each step 
    //  we need the total
    // so log is done outside the block.

}
console.log(sum)

// SOLUTION 3

for  (let num = 1; num <= 50; num ++){
    // this will show the iteration from 1 to 50
    console.log(num)
}

// SOLUTION 3i

for ( let find = 1; find <= 30; find ++){
    console.log(find % 3 === 0 ? "Fizz" : find);
}
// SOLUTION 3ii
for ( let find = 1; find <= 30; find ++){
    console.log(find % 5 === 0 ? "Buzz" : find);
    // Note:this tenary operation methods is a way of sotten if else statement
}

//  SOLUTION -3iii

for ( let find = 1; find <= 30; find ++){
    // this find the multiple of 3 and 5 
    console.log(
        find % 15 === 0 ? "FizzBuZZ":
        find % 3 === 0 ? "Fizz":
        find % 5 === 0 ? "Buzz":
        find
    );
}


// the assignment to be completed

let pin = 1234;
let attempts = 0;

while (attempts < 3) {
    let enteredPin = Number(("Enter your PIN"));
    // let enteredPin = Number(prompt("Enter your PIN"));

    if (enteredPin === pin) {
        console.log("Access granted");
        break;
    } else {
        attempts++;
        console.log("Incorrect PIN");
    }
}

if (attempts === 3) {
    console.log("Too many attempts. You have been logged out.");
}

