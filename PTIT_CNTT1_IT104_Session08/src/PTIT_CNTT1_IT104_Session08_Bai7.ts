const marge = <T>(arr: T[][]): T[] => {
    const newArr = arr.reduce((acc, cur) => {
        return [...acc,...cur];
    },[])
    console.log(newArr);
    return newArr;
}

const listNumber =  [[1, 2], [3, 4], [5, 6]];
marge(listNumber)

const listString = [['apple', 'banana'], ['cherry'], ['date', 'elderberry']]
marge(listString)