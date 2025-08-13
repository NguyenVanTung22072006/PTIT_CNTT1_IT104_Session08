function reverseArray<T>(reverse: T[]): T[] {
    return reverse.reverse()
}

const test1 = [`a`, `b`, `c`]
const test2 = [1,2,3]

console.log(reverseArray(test1));
console.log(reverseArray(test2));