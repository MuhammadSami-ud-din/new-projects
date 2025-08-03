const input= document.querySelector('.input')
let container= document.querySelector('.container')
let desc= document.querySelector('.desc')
let duedate= document.querySelector('.date')
let added=document.querySelector('.added')


let todo= [{
    name:"Sami",
    description:"hi",
    dueDate:"20203-3-4"
}]
   
render()

function render(){
let listdisplay=''
for(let i=0; i<todo.length; i++){
   const list=todo[i];
   const {name, dueDate, description}=list;
   const html=` <div class='creatediv'>
   <div class='name'>${name} </div>
   <div class='description'>${description} </div>
   <div class='lastone'>
   <div class='duedate'> Due Date : ${dueDate} </div>
   <button  class='delete' onclick='todo.splice(${i},1) ; render()'> delete</button>
   </div>
   </div>
      `
   listdisplay += html;
   
  
 
}

    container.innerHTML= listdisplay;


}



function add(){
todo.push({
    name:input.value,
    description:desc.value,
    dueDate:duedate.value
})
console.log(todo)
input.value=''
desc.value=''
duedate.value=''
render()
}