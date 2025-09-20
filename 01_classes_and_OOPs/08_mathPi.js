const descripter = Object.getOwnPropertyDescriptor(Math, "PI");
console.log(descripter)

// console.log(Math.PI);
// Math.PI = 4;
// console.log(Math.PI)

const chai = {
    name : 'ginger tea', 
    price : 250,
    isAvailable : true,

    orderChai : function() {
        console.log("Chai Nahi Bani")
    }
}

console.log(chai)

console.log(Object.getOwnPropertyDescriptor(chai, "name"))

Object.defineProperty(chai, 'name', {
    writable : false,
    enumerable : false,
    configurable : true
})

console.log(Object.getOwnPropertyDescriptor(chai, "name"))

for (const [key, value] of Object.entries(chai)) {
    if(typeof value !==  "function"){
        console.log(`${key} : ${value}`)
    }
    
}