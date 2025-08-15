loadTask();

$('#addTaskBtn').click(function(){
   
    let taskText = $('#taskInput').val().trim();
    if(taskText =='') alert("Dont do empty tasks !!!");
    else{
        //add task in list
        addTask(taskText,false);
        $('#taskInput').val('');
        saveTask()
    }
});

function addTask(text, completed){

    let taskItem = $('<li></li>');
    if (completed) taskItem.addClass('completed');
    taskItem.append(`<span class="task-text">${text}</span>`);
    taskItem.append('<button class="delete-btn">Delete</button>');
    $('#taskList').append(taskItem);
}

  $('#taskList').on('click', 'span.task-text', function () {
    $(this).parent().toggleClass('completed');
    saveTask();
  });

function saveTask(){
    let tasks = [];
    $('#taskList li').each(function () {
      let text = $(this).find('.task-text').text();
      let completed = $(this).hasClass('completed');
      tasks.push({ text, completed });
    });

    localStorage.setItem('tasks', JSON.stringify(tasks));

}


function loadTask() {
    let storedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    storedTasks.forEach(element => addTask(element.text, element.completed));
}

$('#taskList').on('click', '.delete-btn', function () {
$(this).parent().remove();
saveTask();
});