const user =  { 
    username: 'Vijay Hosur', 
    loginCount : 8,
    signedIn : true,

    getUserDetails :function() {
        // console.log("Got user Details from DataBase")
        console.log(`Username : ${this.username}`);
        console.log(this);
    }
}

// console.log(user.username)
// user.getUserDetails()
// console.log(this)

function User(userName, loginCount, isLoggedIn) { 
    this.userName = userName;
    this.loginCount = loginCount;
    this.isLoggedIn = isLoggedIn;

    this.greeting = function() {
        console.log(`Welcome ${this.userName}`)
    }

    return this; 
}

const userOne = new User("Vijay", 4, true);
const userTwo = new User("Javascript", 5, false)
console.log(userOne.constructor)
// console.log(userTwo)

