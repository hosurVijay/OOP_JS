// let myName = "Vijayendra Hosur                 ";


// console.log(myName.truelength);



let myHeros = ["Thor", "SpiderMan", ]

let heroPower = {
    Thor : "Hammer",
    SpiderMan : "Sling",
    
    getSpiderPower : function() {
        console.log(`Spidy Power is ${this.SpiderMan}`);
    },

}

Object.prototype.vijay = function() {
    console.log(`Vijay is present in all the objects`);
}

// heroPower.vijay();
myHeros.vijay();

Array.prototype.heyVijay = function() {
    console.log(`Vijay says Hello!!!`);
}

// heroPower.heyVijay() // This wont work!!


// #Inheritance.

const User = {
    name : "Vijay",
    email : "V@email.com",
}

const Patient = {
    isAlive : true,
}

const PatientinICU = {
    isOnICU : false,
}

const PatientDisease = {
    disease : "Old Age",
    isRecovering : true,
    __proto__ : PatientinICU,
}

Patient.__proto__ = User


// Modern Syntax.

Object.setPrototypeOf(PatientDisease, Patient)

let anotherUserName = "Vijay Hosur                                    ";

String.prototype.trueLength = function() {
    console.log(`${this}`) 
    console.log(`True length is : ${this.trim().length}`) 
}

anotherUserName.trueLength()

"ICETea   ".trueLength()