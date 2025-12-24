function changeText(){
   document.getElementById("title").innerText="Text changed sccessfully!";

}
function changeColor() {
    document.getElementById("title").style.color="red";
    
}

let students=["sofi","karun","raji","ashu","shree","mythu","narmu","nandhu"];

let ul=document.getElementById("studentList");

students.forEach(function(name){
    let li=document.createElement("li");
    li.innerText=name;
    ul.appendChild(li);
});