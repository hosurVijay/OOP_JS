const test = {
    number : 43,
    getNum : function() {
        console.log(this.number);
    } 
}

test.getNum()

const obj = {
    returnThis : function() {
        return this
    } 
}

console.log(obj.returnThis())


const obj2 = {}
console.log(obj.__proto__)

const objproto = {
    name : "Vijay",
    __proto__ : obj
}

console.log(objproto.returnThis())