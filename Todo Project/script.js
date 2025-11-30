const form = document.querySelector('#todoAddForm');
const input = document.querySelector('#todoName');
const ul = document.querySelector('.list-group');
const cardBody = document.querySelectorAll('.card-body')[0];
const cardBody2 = document.querySelectorAll('.card-body')[1];
const clearbutton = document.querySelector('#clearButton');
const filterButton = document.querySelector('#todoSearch');

let todos = []
runevents();

function runevents() {
    form.addEventListener('submit', addTodo);
    document.addEventListener('DOMContentLoaded',pageLoaded);
    cardBody2.addEventListener('click',removeTodo);
    cardBody2.addEventListener('click',CheckTodo);
    clearbutton.addEventListener('click',removeAllTodos);
    filterButton.addEventListener('keyup',filter);
}

function pageLoaded() {
    checkTodosFromStorage();
    todos.forEach(function(todo){
    addTodoToUI(todo);
    })
}

function addTodo(e) {
    if (input.value.trim() === null || input.value.trim().length == 0) {
        showAlert('danger',"Can't be left empty!");
    }
    else if (todos.includes(input.value.trim())) {
        showAlert('warning','There is an existing todo.');
    }
    else {
        addTodoToStorage();
        addTodoToUI(input.value.trim());
        showAlert('success','Todo added.');
    }
    e.preventDefault();
}

function addTodoToStorage() {
    checkTodosFromStorage();
    todos.push(input.value.trim());
    localStorage.setItem('todos', JSON.stringify(todos));
}

function checkTodosFromStorage() {
    let stored = localStorage.getItem("todos");
    if (stored === null) {
        todos = [];
    }
    else {
        todos = JSON.parse(stored);
    }
}

function addTodoToUI(todo) {
    const checkbox = document.createElement('input')
    checkbox.type='checkbox'
    checkbox.id = 'checkbox'

    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between';

    const p = document.createElement('p')
    p.textContent = todo

    const a = document.createElement('a');
    a.href = '#'
    a.className = 'delete-item';

    const i = document.createElement('i')
    i.className = 'fa fa-remove';

    a.appendChild(i);
    li.appendChild(checkbox)
    li.appendChild(p)
    li.appendChild(a);
    ul.appendChild(li);

}

function showAlert(type,message) {
    const div = document.createElement('div')
    div.className = 'alert alert-' + type;
    div.textContent = message;
    div.role = 'alert';
    cardBody.appendChild(div);

    setTimeout(function() {
        div.remove();
    }, 2000);
}

function removeTodo(e) {
    if (e.target.className == 'fa fa-remove') {
        parent = e.target.parentElement.parentElement;
        parent.remove();
        removeTodoFromStorage(parent.textContent);
        showAlert('success','Todo deleted.');
    }
}

function removeTodoFromStorage(parent) {
    checkTodosFromStorage();
    todos.forEach(function(todo,index) {
        if (todo === parent) {
            todos.splice(index,1);
            localStorage.setItem('todos',JSON.stringify(todos));
        }
    })
}

function removeAllTodos() {
    const alltodos = document.querySelectorAll('.list-group-item');
    if (alltodos.length == 0) {
        showAlert('warning',"There are no Todos to be deleted.")
    }
    else {
        alltodos.forEach(function(todo) {
            todo.remove();
        })
    }
    localStorage.clear(todos);
    todos = []
    showAlert('success',"All Todo's has been deleted.");
}

function filter(e) {
    const filterValue = e.target.value.toLowerCase().trim();
    const Todos = document.querySelectorAll('.list-group-item');
    if (Todos.length > 0) {
        Todos.forEach(function(todo) {
            if (todo.textContent.includes(filterValue)) {
                todo.setAttribute('style','display : block');
            }
            else {
                todo.setAttribute('style', 'display : none !important');
            }
        })
    }
    else {
        showAlert('warning','There must be at least 1 Todo to filter.');
    }
}


function CheckTodo(e) {
    const ptag = checkbox.parentElement.querySelector("p")
    if (e.target.id == 'checkbox') {
       if (checkbox.checked) {
        const ptag = checkbox.parentElement.querySelector("p")
        ptag.style = "text-decoration-line: line-through;"
       }
       else {
        ptag.style = ""
       }
    }
}