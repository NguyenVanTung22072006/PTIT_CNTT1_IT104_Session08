function findElement<T>(arr: T[], value: T): T | undefined {
    for (const item of arr) {
        if (item === value) {
            return item;
        }
    }
    return undefined;
}

const numbers1 = [1, 2, 3, 4, 5];
const strings = ["apple", "banana", "cherry"];

console.log(findElement(numbers1, 3));  
console.log(findElement(strings, "banana"));
console.log(findElement(numbers1, 10));     
