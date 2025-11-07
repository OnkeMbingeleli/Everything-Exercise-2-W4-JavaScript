function sum(n) {
    if (typeof n !== "number" || n % 1 !== 0) {
        return "The value passed is not a number";
    }

    let total = 0;
    for (let i = 0; i <= n; i++) {
        total += i;
    }
    return total;
}
sum(5)

function factorial(num) {
    if (num < 0) return "Factorial is not defined for negative numbers";
    let result = 1;
    for (let i = num; i > 0; i--) {
        result *= i;
    }
    return result;
}
factorial(4)

function funkyMath(...args) {
    if (args.length === 2) {

        return args[1] - args[0];

    } else if (args.length === 3) {

        return args[0] * args[1] * args[2];

    } else if (args.length === 4) {

        const sum1 = args[0] + args[1];
        const sum2 = args[2] + args[3];

        return sum1 / sum2;

    }

    return null_invalid;
}

const array = [1, 2, 33, 45, 6, 44];
const oddNumbers = [];

for (let num of array) {
    if (num % 2 !== 0) {
        oddNumbers.push(num);
    }
}
oddNumbers.sort((a, b) => a - b);
console.log("Odd numbers sorted:", oddNumbers);

const me = {
    firstName: "Onkie",
    lastName: "Masiza",
    age: 23,
    favouriteColour: "Olive Green",
    dreamCar: "VW Tourag R-Line V8",
};

me.favouriteFood = "Mvubo";
delete me.age;

console.log(me);