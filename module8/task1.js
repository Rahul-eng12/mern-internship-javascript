let str = "madam";

let reverse = str.split("").reverse().join("");

console.log("Reverse:", reverse);

if (str === reverse) {
    console.log("It is a Palindrome");
} else {
    console.log("It is not a Palindrome");
}