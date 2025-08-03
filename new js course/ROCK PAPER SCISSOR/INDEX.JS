
let res = document.querySelector('.result')
let both = document.querySelector('.both')
let autoPlay= document.querySelector('.auto')

let score = JSON.parse(localStorage.getItem('score'))||{
    ties: 0,
    win: 0,
    loss:0
  }
let set;
let isAuto = false
 function autoplay(){
 if(!isAuto){  
  set =setInterval(function (){
    let arr  =["rock" ,"paper", "scissor"];
    let player= Math.round(((Math.random()*2)));
    let playerMove = arr[player];
    game(playerMove);
    isAuto=true 
 },1000)}
 else{
   clearInterval(set )
   isAuto=false
 }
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



 

 