import { readFileSync } from "fs";

const input = readFileSync("input.txt", "utf8").trim();
const lines = input.split(/\r?\n/);
const grid = lines.map(line => line.split("")); //turns lines into a 2d array i think

const result = detectSquares(grid);
console.log(result);

function detectSquares() {
    let count = 0;

    const rows = grid.length
    const cols = grid[0].length;

    for (let i = 0; i < grid.length; i++) {

        for (let r1 = 0; r1 < rows; r1++) {
            for (let c1 = 0; c1 < cols; c1++) {
                if (grid[r1][c1] !== "#") continue;

                for (let r2 = r1 + 1; r2 < rows; r2++) {
                    for (let c2 = c1 + 1; c2 < cols; c2++) {
                        if (
                            grid[r1][c2] === "#" &&
                            grid[c1][r2] === "#" &&
                            grid[r2][c2] === "#" &&
                            r2 - r1 === c2 - c1
                        ) {
                            count++;
                        }
                    }
                }
            }
        }
    }
    return (count);
}