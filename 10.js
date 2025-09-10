function countCharInArray(arr, char) {
    let count = 0;

    for (let str of arr) {
        for (let c of str) {
            if (c === char) {
                count++;
            }
        }
    }

    return count;
}

const words = ["salom", "string salom", "dunyo go'zal"];
console.log(countCharInArray(words, "e")); 
