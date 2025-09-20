class User {
    constructor(email, password) {
        this.email = email;
        this.password = password
    }

    get email() {
        return this._email.toUpperCase();
    }
    set email(value) {
        return this._email = value;
    }

    get password() {
        return `${this._password.toUpperCase()}`;
    }set password(value) {
        this._password = value;
        
    }
}

const vijay = new User("Vijay@ai.com", "Vijay123#q");
console.log(vijay.password);
console.log(vijay.email);
