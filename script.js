let addBtn=document.getElementById("addbtn");
let taskForm=document.getElementById("taskForm");
let taskInput=document.getElementById("taskInput");
let submitBtn=document.getElementById("submitbtn");
let taskList=document.getElementById("taskList");

addBtn.addEventListener("click",function(){
    taskForm.style.display="block";
});

submitBtn.addEventListener("click",function(){
    let taskName=taskInput.value;

    if (taskName.trim() !== ""){
        let newTask = document.createElement("p");
        newTask.textContent = taskName;
        taskList.appendChild(newTask);
        
        taskInput.value=""
        taskForm.style.display = "none";
        taskList.style.display="block";
    }
    });
