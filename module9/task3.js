let students = [
    { name: "Rahul", mark: 85 },
    { name: "Kiran", mark: 55 },
    { name: "Arun", mark: 75 },
    { name: "Vijay", mark: 40 }
];

let result = students.filter(s => s.mark > 60);

result.forEach(s => console.log(s.name));