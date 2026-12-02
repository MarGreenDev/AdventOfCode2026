import { readFileSync } from "fs";

const input = readFileSync("input.txt", "utf8").trim();
const pattern = ["r", "o", "y", "g", "b", "v"];

let currentPosition = 0;
let distance = 0;
for (let i = 0; i < input.length; i++) {
    const targetIndex = pattern.indexOf(input[i]);
    const steps = (targetIndex - currentPosition + pattern.length) % pattern.length || pattern.length;
    currentPosition = (currentPosition + steps) % pattern.length;
    distance += steps;
}
console.log(distance);