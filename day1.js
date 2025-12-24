function changeText(){
    document.getElementById("title").innerText="Text changed sccessfully!";
}
function changeColor() {
    document.getElementById("title").style.color="red";
}
let students=["sofi","karun","raji","ashu","shree","mythu"];
let u1=document.getElementById("studentList");
students.forEach(function(name){
    let li=document.createElement("li");
    li.innerText=name;
    u1.appentchild(li);
});