// OLD Methode of getter and setter

function User(email, password) {
    this._email = email;
    this._password = password;

    Object.defineProperty(this, "email", {
        get: function() {
            return this._email.toUpperCase();
        },
        set: function(value) {this._email = value;}
    });

    Object.defineProperty(this, "password", {
        get: function() {
            return this._password.toUpperCase();
        },
        set: function(value) {this._password = value;}
    });

}

const vijay = new User("Vijay@AI.com", "123");
console.log(vijay.email);


