let employees = [
    { name: "Rahul", dept: "IT" },
    { name: "Arun", dept: "HR" },
    { name: "Kiran", dept: "IT" },
    { name: "Vijay", dept: "HR" }
];

let groups = {};

for (let emp of employees) {
    if (!groups[emp.dept]) {
        groups[emp.dept] = [];
    }

    groups[emp.dept].push(emp.name);
}

console.log(groups);