// 1. Basic 'this' inside an Object Method 
const person1 = {
    name: "MS",
    city: "Karachi",
    introduce: function(role, level) {
        console.log(`Main ${this.name} hoon (${this.city}) - role: ${role}, level: ${level}`);
    }
};
const person2 = {
    name: "Noman",
    city: "Islamabad"
};

// Normal call: yahan 'this' ka matlab 'person1' hai
person1.introduce("Developer", "Beginner");

// 2. .call() - 'this' ko 'person2' bana kar foran chalana (argument alag-alag)
person1.introduce.call(person2, "Frontend Dev", "Practicing");

// 3. .apply() - 'this' ko 'person2' bana kar foran chalana (argument array main)
person1.introduce.apply(person2, ["JS Learner", "Core Topics"]);

// 4. .bind() - 'this' fix kar ke NAYA function wapas lana (baad main chalane ke liye)
const boundNomanIntro = person1.introduce.bind(person2, "Web Dev", "Building Portfolio");
boundNomanIntro();