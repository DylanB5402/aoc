import * as fs from 'fs';

function main() {

    // const filePath: string = '2026/day1/test.txt';
    const filePath: string = '2026/day1/input.txt';
    const content: string = fs.readFileSync(filePath, 'utf-8');
    const lines: string[] = content.split(/\r?\n/);

    const ids = lines.map((line) => parseInt(line));

    const idCount: Record<number, number> = {};

    ids.forEach((id) => {
        const count = idCount[id];
        if (!count) {
            idCount[id] = 1;
        } else {
            idCount[id] += 1;
        }
    })

    const idCountArray = Object.entries(idCount);

    // part 1

    const sorted = idCountArray.sort((a, b) => b[1] - a[1]);
    
    const part1Solution = [
        sorted[0][0],
        sorted[1][0],
        sorted[2][0],
    ].map((i) => parseInt(i))
    .reduce((prev, current) => current *= prev)

    console.log("part 1 solution:")
    console.log(part1Solution)

    // part 2

    console.log(idCountArray)

    const part2Solution = [
        sorted.at(-1)![0],
        sorted.at(-2)![0],
        sorted.at(-3)![0],
    ].map((i) => parseInt(i))
    .reduce((prev, current) => current *= prev)

    console.log("part 2 solution:")
    console.log(part2Solution)
    
}

main()