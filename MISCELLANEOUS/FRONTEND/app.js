//object prototype
let arr = [1,2,3];
arr.sayHello = () => {
    console.log("hello ! I'm arr");
};

//factory fucntion
// function PersonMaker(name ,age) {
//     const person = {
//         name: name,
//         age: age,
//         talk(){
//             console.log(`Hi ,my name is ${this.name}`);
//         },
//     };
//     return person;
// }

//constructors - it does not return anything and start with capital letter

function Person(name ,age) {
   this.name = name;
   this.age = age;
}

Person.prototype.talk = function() {
    console.log(`Hi , my name is ${this.name}`);
};

let p1 = new Person("abc", 21);
let p2 = new Person("xyz", 21);

//classes in JS
class Person1 {
    constructor(name ,age) {
    this.name = name;
    this.age = age;
    }
    talk() {
        console.log(`Hi ,my name is ${this.name}`);
    }
}

let p3 = new Person1("xyz" ,21);

//inheritence
class Person2 {
    constructor(name ,age) {
        console.log("Perosn class construcot");
        this.name = name;
        this.age = age;
    }
    talk() {
        console.log(`Hi ,I am ${this.name}`);
    }
}
class Student extends Person2 {
    constructor(name ,age ,marks) {
        console.log("Student class construcot");
        super(name,age); //parent class constructor is being called
        this.marks = marks;
    }
}
let stud = new Student("chaitanya" ,21 ,95);

class Teacher extends Person2 {
    constructor(name ,age ,subjects) {
        console.log("Teacher class construcot");
        super(name,age); //parent class constructor is being called
        this.subjects = subjects;
    }
}