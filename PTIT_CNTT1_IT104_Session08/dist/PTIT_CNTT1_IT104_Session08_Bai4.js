"use strict";
function merge(oj1, oj2) {
    return Object.assign(Object.assign({}, oj1), oj2);
}
const person = { name: "Tùng", age: 20 };
const job = { position: "Giám đốc", wage: 100000000 };
console.log(merge(person, job));
