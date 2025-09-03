var todoList = [
  { item: "Buy Milk", dueDate: '3-9-2025'},
  { item: "Study Well", dueDate: '3-9-2025' },
];
displayItems();

function addTodo() {
  let inputElement = document.querySelector("#todo-input");
  let dateElement = document.querySelector("#todo-date");
  let todoItem = inputElement.value;
  let todoDate=dateElement.value;
  todoList.push({item:todoItem,dueDate:todoDate});

  inputElement.value = "";
  dateElement.value="";
  displayItems();
}

function displayItems() {
  var containerElement = document.querySelector(".todo-container");
  containerElement.innerText = "";

  var newhtml='';
  for (var i = 0; i < todoList.length; i++) {
    var {item,dueDate}=todoList[i];

     newhtml += `
     <span>${item}</span>
     <span>${dueDate}</span>
     <button class="btn-delete" onclick="todoList.splice(${i},1)
     displayItems()">Delete</button>
     `;
   // displayElement.innerText = displayElement.innerText + "\n" + todoList[i];
  }
  containerElement.innerHTML=newhtml;
}
