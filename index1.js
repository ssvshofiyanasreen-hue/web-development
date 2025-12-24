let form = document.getElementById("loginForm");
let output = document.getElementById("output");

form.addEventListener("submit",function(e){
    e.preventDefault();

    let name=document.getElementById("username").value;

    if (name ==="") {
        alert("Enter name");
    }else{
        localStorage.setItem("username",name);
        output.innerText="Welcome"+name;
    }
 });
 let savedName=localStorage.getItem("username");
 if (savedName){
    output.innerText="Welcome back"+savedName;
 }