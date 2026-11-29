let word = "hello";
let count = {};

for (let ch of word) {
    count[ch] = (count[ch] || 0) + 1;
}

console.log(count);