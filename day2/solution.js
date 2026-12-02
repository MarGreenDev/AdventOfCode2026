import { readFileSync } from "fs";

const input = readFileSync("input.txt", "utf8").trim();
const pattern = ["r", "o", "y", "g", "b", "v"];
const counts = {
    r: 0,
    o: 0,
    y: 0,
    g: 0,
    b: 0,
    v: 0
};

for (const letter of input) {
    counts[letter]++;
}

let currentPosition = 0;
let distance = 0;
for (let i = 0; i < input.length; i++) {
    let bestDistance = 0;
    let bestLetter = "";

    for (const letter of pattern) {
        if (counts[letter] > 0) {
            const targetIndex = pattern.indexOf(letter);
            const steps = (targetIndex - currentPosition + pattern.length) % pattern.length || pattern.length;
            if (steps > bestDistance) {
                bestLetter = letter;
                bestDistance = steps;
            }
        }
    }
    distance += bestDistance;
    currentPosition = pattern.indexOf(bestLetter);
    counts[bestLetter]--;
}
console.log(distance);