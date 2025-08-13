function merge<T, U>(oj1:T, oj2:U): T & U {
    return {...oj1, ...oj2}
}

const person = {name: "Tùng", age: 20}
const job = {position: "Giám đốc", wage: 100000000}

console.log(merge(person,job));
