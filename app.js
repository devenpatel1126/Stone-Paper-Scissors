let userScore=0
let compScore=0

const choice=document.querySelectorAll(".choice")
const result=document.querySelector("#msg")

const userScorep=document.querySelector("#user-score")
const compScorep=document.querySelector("#comp-score")

choice.forEach((choice) => 
{
    choice.addEventListener("click" , () =>
    {
        const userChoice=choice.getAttribute("id")
        console.log("choice was selected",userChoice)
        playGame(userChoice)
    });
});

const playGame=(userChoice) => 
{
    console.log("userchoice is",userChoice)
   const compChoice = genCompChoice()
    console.log("compchoice is",compChoice)
   if (userChoice===compChoice)
   {
    draw()
   }
   else{
    let userWin=true
    if(userChoice==="Rock")
    {
        userWin= compChoice==="Paper" ? false : true
    }
    else if(userChoice==="Paper")
    {
        userWin= compChoice==="Scissors" ? false : true
    }else
    {
        userWin= compChoice==="Rock" ? false : true
    }
    showWinner(userWin,compChoice,userChoice)
   }
}

const genCompChoice=()=>
{
    option=["Rock","Paper","Scissors"]
    
    const ranChoice=Math.floor(Math.random()*3)
    console.log(ranChoice)
    return option[ranChoice]
}

const draw = () =>
{
    console.log("Draw")
    result.innerText="Match Draw !"
    result.style.backgroundColor="purple"
}

const showWinner=(userWin,compChoice,userChoice) => 
{
    if(userWin)
    {
        userScore++;
        userScorep.innerText=userScore;
        result.innerText= `You Win ! Your ${userChoice} beats ${compChoice}` 
        result.style.backgroundColor="green"
    }
    else
    {
        compScore++;
        compScorep.innerText=compScore;
        result.innerText=`You Lose. Comp ${compChoice} beats ${userChoice}`
        result.style.backgroundColor="red"
    }
}