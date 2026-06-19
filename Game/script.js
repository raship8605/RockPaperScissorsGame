let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score")

const genCompChoice=()=>{
    const options=['rock','paper','scissors'];
    const randIdx= Math.floor(Math.random()* 3);
    return options[randIdx];
    //rock, paper, scissor
}
const drawGame=()=>{
    console.log("game was draw.");
    msg.innerText="Game was drawn , play again";
    msg.style.backgroundColor="#081b31";

   
}
const showWinner=(userWin,userChoice, compChoice)=>{
   if (userWin){
        userScore++;
        userScorePara.innerText=userScore;
        console.log("You win");
        msg.innerText="You win!";
       
        msg.style.backgroundColor="green";
    }
    else{
        compScore++;
        compScorePara.innerText=compScore;
        console.log("You loose")
        msg.innerText="You loose!"
        msg.style.backgroundColor="red";
    }
}

const playgame=(userChoice)=>{
    console.log("User choice= ",userChoice);
    const compChoice=genCompChoice();
    console.log("computer choice=",compChoice)

    //computer choice
    if(userChoice === compChoice){
       drawGame();
    }
    else{
        let userWin=true;
        if(userChoice ==="rock")
        {
            //scissor ,paper
            userWin=compChoice==="paper"? false :true;

        }else if(userChoice==="paper"){
             //rock,scisspor
             userWin=compChoice==="scissors"?false:true;

        }else{
            compChoice==="rock"?false:true;
        }
        showWinner(userWin);
    }
}


choices.forEach((choice)=>{
    console.log(choice);
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        console.log("Choice was clicked",userChoice);
        playgame(userChoice)
    });
});