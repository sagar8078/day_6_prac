var name = "Sagar Prajapati";

const A ={
    "name": "sagar",
    "roll": 230,
    "callback": function(){
        console.log(this);
    }
}

A.callback();
console.log(this);