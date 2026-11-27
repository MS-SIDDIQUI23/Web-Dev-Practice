// 1. Object Creatioon (Key-Value pairs)
const user = {
    name: "MS",
    age: 27,
    city: "Karachi",
    isDeveloper: true
};
console.log("Initial User:", user);

// 2. Accessing Data (Dot & Bracket Notation)
console.log("Name (Dot):", user.name);
console.log("City (Bracket):", user["city"]);

// 3. Update, Add & Delete (Practical Object Manipulation)
user.city = "karachi"; // Exisiting value update
user.role = "Frontend Dev"; // Add New property
delete user.isDeveloper; // Property Delete
console.log("After Update/Add/Delete:", user);

// 4. Object ke Andar Function (Method)
const student = {
    name: "MS",
    sayHello: function () {
        console.log("Hello, my name " + "is " + this.name  );
    }
};
student.sayHello();

// 5. Object Destruction (Modern & Clean Extraction)
const { name, age, city } = user;
console.log("Destructured:", name, age, city);