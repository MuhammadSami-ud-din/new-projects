// let cartQuantity=0
// let age =30;
// if(age>=18){
//     console.log("u can drive");
// }
// else{
//     console.log("u cant drive")
// }

// let player= "";

// let arr  =["rock" ,"paper", "scissor"];
// let computer= Math.round(((Math.random()*2)));
// let comp = arr[computer];

// if (player===comp){
//     alert("tie")
// } else if (player==="scissor" && computer==="paper"){
//     alert("you won");
// }else{
//     alert("u lost");
// }

  //  interview question
// let a= "aabbccddeffg";
// for ( let i=0; i<=a.length-1; i+=2){
  
//   if (!(a[i]===a[i+1])){
//     console.log(a[i])
//     break;
//   }
// }




      // FUNCTIONS


  // function game(x){
  //   let player=x;
  //   let arr  =["rock" ,"paper", "scissor"];
  //   let computer= Math.round(((Math.random()*2)));
  //   let comp = arr[computer];


  //   if (player===comp){
  //     console.log("tie")
  //   } else if (player==="scissor" && comp==="paper" || 
  //              player==="paper"   && comp==="rock"  ||
  //              player==="rock"    && comp==="scissor"
  //   ){
  //     console.log("you won");
  //   }else{
  //     console.log("u lost");
  // }
  // console.log(`${comp} and${player}`)


  // }



  // OBJECTS

  //  let trainTicket= {
  //   name: "Muhammad Sami",
  //   date: 21,
  //   trainNo: Math.floor(Math.random()*100000)
  //  }


  //  function display(){
  //   document.body.innerText= `name: ${trainTicket.name}
  //                             date: ${trainTicket.date}
  //                             no.: ${trainTicket.trainNo}`
  //  }

/*


let res = document.querySelector('.result')
let both = document.querySelector('.both')

let score = JSON.parse(localStorage.getItem('score'))||{
    ties: 0,
    win: 0,
    loss:0
  }

 document.querySelector('.dis').innerHTML= `losses: ${score.loss} wins: ${score.win} ties: ${score.ties}` 

  function game(x){
    let player=x;
    let arr  =["rock" ,"paper", "scissor"];
    let computer= Math.round(((Math.random()*2)));
    let comp = arr[computer];


    if (player===comp){
      res.innerText="tie"
      score.ties+=1;
    } else if (player==="scissor" && comp==="paper" || 
               player==="paper"   && comp==="rock"  ||
               player==="rock"    && comp==="scissor"
    ){
      res.innerText="you won";
       score.win+=1;
    }else{
      res.innerText = " u lost";
     
       score.loss+=1;
  }
  
  localStorage.setItem('score', JSON.stringify(score))
  document.querySelector('.both').innerHTML=`you <img src="${player}-emoji.png"> - computer <img src="${comp}-emoji.png">`
 
   
 document.querySelector('.dis').innerHTML= `losses: ${score.loss} wins: ${score.win} ties: ${score.ties}` 

  }

  function reset(){
    
    score.loss=0;
    score.win=0;
    score.ties=0;
   localStorage.removeItem('score')
   location.reload()
  }
*/


 /* LOCAL STORAGE    */
     
// const hell = document.querySelector(".div")

//     let trainTicket= {
//     name: "Muhammad Sami",
//     date: 21,
//     trainNo: Math.floor(Math.random()*100000)
//    }
  
 
//  localStorage.setItem("ticket", JSON.stringify(trainTicket))

//    function display(){
//     let sami=localStorage.getItem("ticket")
//     let samii= JSON.parse(sami)
//     console.log(samii);
    
   
   
//     console.log(trainTicket)
    
//    }
   




    // DOM
// let input=document.querySelector('.input')
// let display=document.querySelector('.display')

// function calculate(){
//   let thing =input.value;
//   if(thing<40){
//     let res=parseInt(thing)+10;
// display.innerText = `${res}$`

//   }else{
//     display.innerText=thing+"$";
//   }

// }


  
    //  TO DO LIST

    let list=[{
      name:'Sami',
      duedate:'2022-7-3'
    }, {
      name:'hi ',
      duedate:'2022-7-3'
     }];
    let add= document.querySelector('.add')
    let input= document.querySelector('.enter')
    let container= document.querySelector('.container')
    let date = document.querySelector('.date')

    rendered()
   
   function rendered(){
    let todolist='';
    for (let i=0;i<list.length;i++){
      let todoObject=list[i];
      let {name,duedate}=todoObject;
       
      
      const html=`
     <div class="sami">${name}  </div> 
     <div> ${duedate} </div>
     <button onclick="list.splice(${i},1) ;rendered() ; custom(); " class="delete">delete</button> 
     
      `
        todolist+=html;
      
       container.innerHTML=todolist; 
       
      

    }
     
  }
  function custom(){
    if(list.length===0){
        container.innerHTML='add new task'
       } 
  }
   
    function render(){
     list.push({
      name:input.value,
      duedate : date.value
     })
    input.value="";
    date.value="";
    rendered()

    }
    