import { readFileSync } from "fs";

const input = readFileSync("input.txt", "utf8").trim();
const theDigits = input.split("\n");

let digitsObject = {};
for (let i = 0; i < theDigits.length; i++) {
    if (digitsObject[theDigits[i]] == null) {
        digitsObject[theDigits[i]] = 1;
    } else {
        digitsObject[theDigits[i]] = digitsObject[theDigits[i]] + 1;
    }
}

let results = [];

for (var digit in digitsObject) {
    results.push([digit, digitsObject[digit]]);
}

results.sort(function (a, b) {
    return a[1] - b[1]
});

// const resultsReversed = results.reverse();

// console.log("Result:" + resultsReversed[0][0] * resultsReversed[1][0] * resultsReversed[2][0]);

// console.log(results);
console.log("Solution: " + results[0][0] * results[1][0] * results[2][0]);