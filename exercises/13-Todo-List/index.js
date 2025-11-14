// Your code here
const input = document.querySelector("#addToDo");
const listOfTodos = document.querySelector("ul");

input.addEventListener("keyup", (e) => {
    if (e.keyCode === 13) {
//         const newLi = `
//     <li>
//         <span><i class="fa fa-trash"></i></span> ${e.target.value}
//     </li>
// `;
        const newLi = document.createElement("li");
        newLi.innerHTML = `<span><i class="fa fa-trash"></i></span> ${e.target.value}`;
        
        listOfTodos.appendChild(newLi)


        input.value = "";
        addlistenersToTrashIcons();
    }
});

function deletefunction(e) {
    listOfTodos.removeChild(e.target.parentElement.parentElement);
}

function addlistenersToTrashIcons() {
    const trashIcons = document.querySelectorAll(".fa.fa-trash");

    trashIcons.forEach((elem) => {
        elem.addEventListener("click", deletefunction);
    });
}

addlistenersToTrashIcons();
