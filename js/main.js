// Daily Task Manager - main script

// 1. Mobile navigation toggle
var toggle = document.getElementById('nav-toggle');
var nav = document.getElementById('site-nav');
if (toggle && nav) {
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// 2. Demo to-do list (saved in the browser)
var todoForm = document.getElementById('todo-form');
var todoList = document.getElementById('todo-list');
var todoInput = document.getElementById('todo-input');
var todoCount = document.getElementById('todo-count');
var tasks = [];
try { tasks = JSON.parse(localStorage.getItem('daily_tasks')) || []; } catch (e) { tasks = []; }

function saveTasks() {
  try { localStorage.setItem('daily_tasks', JSON.stringify(tasks)); } catch (e) {}
  renderTasks();
}

// Draw all tasks on the page
function renderTasks() {
  if (!todoList) return;
  todoList.innerHTML = '';
  tasks.forEach(function (task, index) {
    var li = document.createElement('li');
    if (task.done) li.className = 'done';
    li.innerHTML = '<label><input type="checkbox"><span></span></label><button class="todo-del" type="button">Delete</button>';
    li.querySelector('span').textContent = task.text;
    li.querySelector('input').checked = task.done;
    li.querySelector('input').addEventListener('change', function () { tasks[index].done = !tasks[index].done; saveTasks(); });
    li.querySelector('.todo-del').addEventListener('click', function () { tasks.splice(index, 1); saveTasks(); });
    todoList.appendChild(li);
  });
  var left = tasks.filter(function (t) { return !t.done; }).length;
  if (todoCount) todoCount.textContent = left + ' task(s) left';
}

if (todoForm && todoInput) {
  todoForm.addEventListener('submit', function (event) {
    event.preventDefault();
    var text = todoInput.value.trim();
    if (!text) return;
    tasks.push({ text: text, done: false });
    todoInput.value = '';
    saveTasks();
  });
  renderTasks();
}

// 3. Contact form validation
var form = document.getElementById('contact-form');
var statusBox = document.getElementById('form-status');
if (form && statusBox) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var name = document.getElementById('name').value.trim();
    var email = document.getElementById('email').value.trim();
    var subject = document.getElementById('subject').value.trim();
    var message = document.getElementById('message').value.trim();
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    statusBox.className = 'status-error';
    if (!name || !email || !subject || !message) {
      statusBox.textContent = 'Please fill in all fields.';
    } else if (!emailPattern.test(email)) {
      statusBox.textContent = 'Please enter a valid email address.';
    } else {
      statusBox.className = 'status-ok';
      statusBox.textContent = 'Thank you, ' + name + '! Your message has been received.';
      form.reset();
    }
  });
}
