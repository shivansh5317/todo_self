let count =0;
const { response } = require("express");

function fundelete(num) {
      const element = document.getElementById("newdiv" + num);
      if (element) {
        element.remove();
      }
    }

function function1(){
    count=count+1;
    const inputvalue=document.getElementById("input1").value;
    const newTodo = document.createElement("div");
    newTodo.className="newdiv";
    newTodo.id="newdiv"+count.toString();
 

    newTodo.innerHTML = `
        <h1>${inputvalue}</h1>
        <button onclick="editTodo(${count})">edit</button>
        <button onclick="fundelete(${count})">delete</button>
      `;
    document.getElementById("divtobeinserted").appendChild(newTodo);
}


