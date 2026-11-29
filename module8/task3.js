let dob = new Date("2004-07-15");
let today = new Date();

let age = today.getFullYear() - dob.getFullYear();

let month = today.getMonth() - dob.getMonth();

if (month < 0 || (month === 0 && today.getDate() < dob.getDate())) {
    age--;
}

console.log("Age:", age);