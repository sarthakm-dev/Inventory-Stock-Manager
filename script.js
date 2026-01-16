

let data = 0;

document.getElementById("counting").innerText = data;


function increment() {
    data = data + 1;
    document.getElementById("counting").innerText = data;
}

function decrement() {
    data = data - 1;
    document.getElementById("counting").innerText = data;
}

const form = document.getElementById("form-container");
 
const input = document.getElementById("text-input")
const addBtn = document.getElementById("add");
const removeBtn = document.getElementById("remove");
addBtn.addEventListener("click",()=>{
    increment();
})
removeBtn.addEventListener("click",()=>{
    decrement();
})
submit.addEventListener("click",()=>{
    console.log("Clicked")
    const text = input?.value;
    const quantity = data;
    const table = document.getElementById("main-table");
    table.createElement(tr);
    const row = `
    <td>${text}</td>
    <td>${ quantity}</td>
    `
    table.appendChild(row);
})