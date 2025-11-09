let taskList = document.getElementById('taskList');
let taskInput = document.getElementById('taskInput');
let addTaskBtn = document.getElementById('addTaskBtn'); 


addTaskBtn.addEventListener('click', function() {
    let task = taskInput.value;
    if(task === '') {
        alert('Please enter a task');
        return;
    }
    else{

        taskList.innerHTML += `
        <li>
        
        ${task}
        <span class="deleteBtn" >${'\u00d7'}</span>

        </li>` ;
        taskInput.value = '';
        saveData()
    }
    })



taskList.addEventListener('click',function(e){
    if(e.target.tagName === 'LI'){
        e.target.classList.toggle('checked');
        saveData()
    }else if(e.target.tagName === 'SPAN'){
        e.target.parentElement.remove();
        saveData()
    }
},false)


function saveData() {
    localStorage.setItem('data', taskList.innerHTML);
}

function showTask(){
    taskList.innerHTML = localStorage.getItem("data")
}
showTask()