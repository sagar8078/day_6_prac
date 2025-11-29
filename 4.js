var name = "Sagar Prajapati";

const A ={
    "name": "Aniket",
    "roll": 230,
    "callback" : function (){
        function abc(){
        console.log(this.name);
        }  
        abc();
    }
}

A.callback();


function add(){
    console.log("hello");
    
}
add();