const inputEl = document.getElementById("do");
const buttunEl = document.getElementById("add");
const tasksEl = document.getElementById("tasks");


buttunEl.addEventListener("click",()=>{
if(inputEl.value===""){
alert("enter task")
}else{
    
    const li=document.createElement("li");
    const text=document.createTextNode(inputEl.value);
    li.appendChild(text);
    tasksEl.appendChild(li);
    inputEl.value="";
}

});
