function findFirstEven<T>(arr: T[], predicate: (item: T) => boolean): T | undefined {
    for (const item of arr) {
        if (typeof item === "number" && item % 2 === 0 && predicate(item)) {
            return item;
        }
    }
    return undefined;
}

const numbers = [1, 3, 5, 8, 10, 12];

const result = findFirstEven(numbers, num => num > 5);
console.log(result);
