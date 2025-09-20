class User {
    constructor(username) {
        this.username = username;
    }
    
    logMe() {
        console.log(`User ${this.username} has loggedIn`);
    }

    static createUniqueId() {
        return `${this.username}123`
    }
}; 

const userVijay = new User("Vijay");
// console.log(userVijay.createUniqueId())


class Teacher extends User {
    constructor(username, email) {
        super (username);
        this.email = email;
    }
}

const iphone = new Teacher("iphone7", "i@iphone.com");
console.log(iphone.logMe())