
const cl = console.log;

const todoForm = document.getElementById('todoForm');
const todoItemControl = document.getElementById('todoItem');
const addTodoBtn = document.getElementById('addTodoBtn');
const updateTodoBtn = document.getElementById('updateTodoBtn');
const todoList = document.getElementById('todoList');

let todoArr = [];

const uuid = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, char => {
        const random = Math.random() * 16 | 0;
        const value = char === 'x' ? random : (random & 0x3 | 0x8);
        return value.toString(16);
    });
};

const onRemove = (ele) => {
    let getConfirm = confirm(`are you sure you want to remove this item?`);
    cl(getConfirm);
    if (getConfirm === true) {

        let REMOVE_ID = ele.closest('li').id;
        cl(REMOVE_ID);

        let getIndex = todoArr.findIndex(todo => {
            return todo.todoId === REMOVE_ID;
        });

        cl(getIndex);

        todoArr.splice(getIndex, 1);
        ele.closest('li').remove();

    }

}

let EDITED_ID;
const onEdit = (ele) => {
    cl(ele.closest('li').id);
    EDITED_ID = ele.closest('li').id;
    cl(EDITED_ID);

    let EDITED_OBJ = todoArr.find(todo => {
        return todo.todoId === EDITED_ID;
    });
    cl(EDITED_OBJ);

    todoItemControl.value = EDITED_OBJ.todoItem;

    updateTodoBtn.classList.remove('d-none');
    addTodoBtn.classList.add('d-none');
}

const createLists = (arr) => {
    let result = '';
    arr.forEach(todo => {
        result += `
                     <li class="list-group-item d-flex justify-content-between" id = "${todo.todoId}">
                                <strong>${todo.todoItem}</strong>
                                <div>

                                    <i class="fa-solid fa-pen-to-square text-success" onclick="onEdit(this)"></i>
                                    <i class="fas fa-trash text-danger" onclick = "onRemove(this)"></i>
                                </div>

                            </li>
        `
    });

    todoList.innerHTML = result;

}
createLists(todoArr);


const onSubmit = (eve) => {
    eve.preventDefault();
    cl(`Event is bind successfully`);

    if (todoItemControl.value.trim() === "") {
        alert(`please enter a todoItem`);
        return;
    }

    let todoObj = {
        todoItem: todoItemControl.value,
        todoId: uuid()
    }
    cl(todoObj);

    todoArr.push(todoObj);
    cl(todoArr);

    todoForm.reset();
    createLists(todoArr);

}


const onTodoUpdate = () => {
    if (todoItemControl.value.trim() === "") {
        alert(`Todo Item cannot be empty`)
        return;
    }

    let UPDATED_ID = EDITED_ID;

    let UPDATED_OBJ = {
        todoItem: todoItemControl.value,
        todoId: UPDATED_ID
    }
    cl(UPDATED_OBJ);

    todoForm.reset();

    let getIndex = todoArr.findIndex(todo => {
        return todo.todoId === UPDATED_ID;
    });
    cl(getIndex);

    todoArr[getIndex] = UPDATED_OBJ;
    let li = document.getElementById(UPDATED_ID);
    cl(li)
    cl(li.firstElementChild);

    li.firstElementChild.textContent = UPDATED_OBJ.todoItem

    updateTodoBtn.classList.add('d-none');
    addTodoBtn.classList.remove('d-none');

}





todoForm.addEventListener("submit", onSubmit);
updateTodoBtn.addEventListener("click", onTodoUpdate);


