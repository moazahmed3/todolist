/*
1- take use input
2- add data to storage
3- display tasks
4- check 
5- display checked tasks
6- delete for task
7- clear all
8- search
*/


var userInputTask = document.getElementById("userInputTask");
var tasksBox = document.getElementById("tasks");
var finishedTasksBox = document.getElementById("finishedTasks");
var editOverlay = document.getElementById("editOverlay");
var editTaskInput = document.getElementById("editTaskInput");
var progressBar = document.getElementById("progressBar");


console.log(userInputTask);

var tasks;
var finishedTasks;

var currentEditIndex;
// check if there is any tasks or not
if(localStorage.getItem("tasks")==null){
    tasks =[];
}else{
    tasks=JSON.parse(localStorage.getItem("tasks"));
    displayTasks(tasks);
}

// check if there is any finished tasks or not
if(localStorage.getItem("finishedTasks")==null){
    finishedTasks =[];
}else{
    finishedTasks=JSON.parse(localStorage.getItem("finishedTasks"));
    displayFinishedTasks(finishedTasks);
}


console.log(tasks)
// add tasks 
function addTask() {
    tasks.push(userInputTask.value);
    localStorage.setItem("tasks",JSON.stringify(tasks));
    // console.log(userInputTask.value);
    // console.log(tasks);
    displayTasks(tasks);
    userInputTask.value=""

}

// display tasks to the user
function displayTasks(arr){
    var box=""
    for(var i = 0 ; i < arr.length ; i++){
        box+=`
        <div class="col-lg-7">
                        <div class="task d-flex justify-content-between p-2 rounded-2">
                            <p class=" m-0 d-flex align-items-center "> ${arr[i]}</p>
                            <div class="icons ">
                                <button onclick="editTask(${i})" class="btn edit">                                   
                                    <i class="fa-solid fa-edit"></i>
                                </button>
                                <button onclick="checkTask(${i})" class="btn check">                                   
                                    <i class="fa-solid fa-check"></i>
                                </button>
                                <button onclick="deletTask(${i})" class="btn delete">
                                    <i class="fa-solid fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    </div>
        `
    }
    tasksBox.innerHTML=box;
    updateProgressbar()
}

// display Finishedtasks to the user
function displayFinishedTasks(arr){
    var box=""
    for(var i = 0 ; i < arr.length ; i++){
        box+=`
         <div class="col-lg-7">
                        <div class="task d-flex justify-content-between p-2 rounded-2">
                            <p class=" m-0 d-flex align-items-center text-decoration-line-through"> ${arr[i]}</p>
                            <div class="icons ">
                                <button onclick="redoTask(${i})" class="btn redo">                                   
                                    <i class="fa-solid fa-redo"></i>
                                </button>
                                <button onclick="deletFinishedTask(${i})" class="btn delete">
                                    <i class="fa-solid fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    </div>
        `
    }
    finishedTasksBox.innerHTML=box;
    updateProgressbar()
}

// check task and add it to finished tasks
function checkTask(index){
finishedTasks.push(tasks[index])
tasks.splice(index,1)
localStorage.setItem("tasks",JSON.stringify(tasks));
localStorage.setItem("finishedTasks",JSON.stringify(finishedTasks));
displayTasks(tasks);
displayFinishedTasks(finishedTasks);

}

// delete task from tasks 
function deletTask(index){
tasks.splice(index,1);
localStorage.setItem("tasks",JSON.stringify(tasks));
displayTasks(tasks);
}
function deletFinishedTask(index){
finishedTasks.splice(index,1);
localStorage.setItem("finishedTasks",JSON.stringify(finishedTasks));
displayFinishedTasks(finishedTasks);
}
// redo finished task
function redoTask(index){
   tasks.push(finishedTasks[index])
finishedTasks.splice(index,1)
localStorage.setItem("tasks",JSON.stringify(tasks));
localStorage.setItem("finishedTasks",JSON.stringify(finishedTasks));
displayTasks(tasks);
displayFinishedTasks(finishedTasks); 
}
// clear all data 
function clearAll(){
    tasks=[];
    finishedTasks=[];
    localStorage.removeItem("tasks");
    localStorage.removeItem("finishedTasks");
    displayTasks(tasks);
    displayFinishedTasks(finishedTasks);
}

// search for a certain task 
function searchTask(searchValue){
    var result =[];
    for(var i = 0 ; i < tasks.length ;i++){
        if(tasks[i].toLowerCase().includes(searchValue.toLowerCase())){
            result.push(tasks[i])
        }
    }
    if(result.length==0){
        tasksBox.innerHTML=`<h2 class="text-danger text-center">No Tasks Found</h2>`
    }else{
        displayTasks(result);
    }
}
// open modal
function editTask(index){
    currentEditIndex=index;
    editOverlay.classList.remove("d-none");
    editTaskInput.value=tasks[index];
}
// save edit
function saveEdit(){
    if(editTaskInput.value==""){
        document.getElementById("alertedit").classList.remove("d-none")
    }else{
        tasks.splice(currentEditIndex,1,editTaskInput.value);
localStorage.setItem("tasks",JSON.stringify(tasks));
editTaskInput.value=""
closeModal();
displayTasks(tasks);
    }

}
// close modal
function closeModal(){
    editOverlay.classList.add("d-none")
    document.getElementById("alertedit").classList.add("d-none")
}

function updateProgressbar(){
    if(tasks&&finishedTasks){
    var   totalTasks=finishedTasks.length+tasks.length;
 var  finished=finishedTasks.length;
    precentage=(finished/totalTasks) *100
    progressBar.style.width=`${precentage}%`
    progressBar.setAttribute("aria-valuenow",`${precentage}`)
    }
}
 updateProgressbar()
// document.addEventListener("",function(e){
//     console.log(e.target.value);
//     this.value
// })

