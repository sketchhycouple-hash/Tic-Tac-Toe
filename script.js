const cells = document.querySelectorAll(".cell")

const statusText = document.getElementById("status")

const resultScreen = document.getElementById("resultScreen")
const resultText = document.getElementById("resultText")

const newGameBtn = document.getElementById("newGame")
const restartBtn = document.getElementById("restartGame")

let board = ["","","","","","","","",""]

let currentPlayer = "X"
let gameActive = true

const winPatterns = [

[0,1,2],
[3,4,5],
[6,7,8],

[0,3,6],
[1,4,7],
[2,5,8],

[0,4,8],
[2,4,6]

]

cells.forEach(cell=>{
cell.addEventListener("click",handleClick)
})

restartBtn.addEventListener("click",restartGame)
newGameBtn.addEventListener("click",restartGame)

function handleClick(e){

const index = e.target.dataset.index

if(board[index] !== "" || !gameActive){
return
}

board[index] = currentPlayer

e.target.textContent = currentPlayer

checkWinner()

currentPlayer = currentPlayer === "X" ? "O" : "X"

if(gameActive){
statusText.textContent = "Player " + currentPlayer + "'s Turn"
}

}

function checkWinner(){

for(let pattern of winPatterns){

const [a,b,c] = pattern

if(board[a] && board[a] === board[b] && board[a] === board[c]){

gameActive = false

showResult("🎉 Player " + board[a] + " Wins!")

return

}

}

if(!board.includes("")){

gameActive = false

showResult("🤝 It's a Draw!")

}

}

function showResult(message){

resultText.textContent = message

resultScreen.classList.add("active")

}

function restartGame(){

board = ["","","","","","","","",""]

cells.forEach(cell=>{
cell.textContent = ""
})

currentPlayer = "X"
gameActive = true

statusText.textContent = "Player X's Turn"

resultScreen.classList.remove("active")

}