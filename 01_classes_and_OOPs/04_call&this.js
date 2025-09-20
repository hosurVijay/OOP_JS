function setUserName(userName) {
    this.userName = userName;
    console.log("I'm Called!!")

}

function createUser(userName, email, password) {
    
    setUserName.call(this, userName);
    this.email = email;
    this.password = password;
}

const user1 = new createUser("Vijay", "Vijay@123", "123")
console.log(user1);