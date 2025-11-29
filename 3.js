var name = "Sagar Prajapati";

const A ={
    "name": "Aniket",
    "roll": 230,
    "callback" : function (){
        abc = ()=>{
        console.log(this.name);
        }  
        abc();
    }
}

A.callback();
