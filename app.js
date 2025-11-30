const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [6, 4, 2]
];

const squareEls = document.querySelectorAll('.sqr');
const messageEl = document.querySelector('#message');
const resetBtnEl = document.querySelector('#reset');

function init() {
    board = [
     "", "", "",
     "", "", "",
     "", "", "",
    ];
    turn = "X";
    winner = false;
    tie = false;
    render();
}
init();

function updateBoard() {
    board.forEach((value, index) => {
        const square = squareEls[index];
        square.textContent = value; // connects to matching div
    
        if (value === 'X') 
            square.style.color = "#fba9ed";
        else if (value === 'O')
            square.style.color = "#7cf8f8";
    })
}

function updateMessage() {
    if (winner === false && tie === false) {
        messageEl.textContent = `It's ${turn}'s turn`;
    } else if (winner === false && tie === true) {
        messageEl.textContent = "It's a tie!";
    } else {
        messageEl.textContent = `Player ${turn} won!`;
    }
}


function render() {
  updateBoard();
  updateMessage();
}


function placePiece(index) {
    board[index] = turn;
}


function checkForWinner() { 
  for (let i = 0; i < winningCombos.length; i++) {
    const [a, b, c] = winningCombos[i];
    if (
      board[a] !== '' &&
      board[a] === board[b] &&
      board[a] === board[c]
    ) {
      winner = true;
      return;
    }
  }
}


function checkForTie () {
    if (winner === false && (!board.includes(""))) {
      tie = true;
    }
  }

function switchPlayerTurn() {
    if (winner === true) {
        return;
}   else if (winner === false && turn === 'X') {
        turn = 'O';
}   else if (winner === false && turn === 'O') {
        turn = 'X';
}    else {
        return;
}
}

for (let i = 0; i < squareEls.length; i++) {
  squareEls[i].addEventListener("click", handleClick);
}

function handleClick(event) {
  const squareIndex = event.target.id;

  if (winner === true) return;
  if (board[squareIndex] === 'X' || board[squareIndex] === 'O') return;

  placePiece(squareIndex);   
  checkForWinner();         
  checkForTie();            
  switchPlayerTurn();        
  render();                  
}

resetBtnEl.addEventListener('click', init);


function init() {
  console.log('init called');
  board = Array(9).fill('');
  turn = 'X';
  winner = false;
  tie = false;
  render(); 
}

function handleClick(event) {
  const squareIndex = Number(event.target.id);
  if (winner) return;
  if (board[squareIndex]) return;

  placePiece(squareIndex);
  checkForWinner();
  checkForTie();
  switchPlayerTurn();

  render(); 
}

resetBtnEl.addEventListener('click', init); 