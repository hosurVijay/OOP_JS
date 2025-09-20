function multipliers(num) {
    return num*5;
}

multipliers.power = 2;
console.log(multipliers(5));
console.log(multipliers.power);
console.log(multipliers.prototype);


function createUser(username, score) {
    this.username = username;
    this.score = score;
    

}

createUser.prototype.increment = function() {
    this.score++;
    console.log(this.score)
}

createUser.prototype.printMe = function () {
    console.log(`Score is ${this.score}`)
}

const vijay = new createUser("Vijay", 25)
const tea = new createUser("Tea", 55);

vijay.increment();
vijay.printMe();


