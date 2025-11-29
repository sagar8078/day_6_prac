var name = "Sagar Prajapati";

const A ={
    "name": "sagar",
    "roll": 230,
    "callback": ()=>{
        console.log(this.name);   // arrow function does not support this it will show undefine
    }
}

A.callback();


// arrow function does not have this own this it always search for parent function this. if parent function does not have this then
// it always search for everywhere.

// in browser this refer to the window object and inside window object our object is there thats why 
// in arrow this.name refer to sagar prajapati and inside node it is undefine because in node there is not parent function object