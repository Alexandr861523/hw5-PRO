//hw 5.1

// let counter = 20;
// while (counter <= 30) {
//     console.log("Number:" , counter);
//     counter += 0.5;
// }

//hw 5.2

// for (let i = 10; i <= 100; i += 10) {
//     console.log(`Total: 26 * ${i} = ${26*i}`);
// }

//hw 5.3

// let Number = prompt("Enter a whole number:");

// for (let i = 1; i <= 100; i++) {
//     if (i * i <= Number) {
//         console.log(i);
//     }
// }

//hw 5.4

const number = prompt("Enter a whole number:");
let value = true;

if (number <= 1) {
    value = false;
} else {
    for (let i = 2; i < number; i++) {
        if (number % i === 0) { 
            value = false;
            break;
        }
    }
}

if (value) {
    console.log(`${number} — prime number`);
} else {
    console.log(`${number} — not a prime number`);
}