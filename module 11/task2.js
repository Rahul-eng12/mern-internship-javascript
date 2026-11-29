const students = new Map();

students.set(101, "Rahul");
students.set(102, "Arun");
students.set(103, "Kiran");

for (const [roll, name] of students) {
    console.log(roll, name);
}
