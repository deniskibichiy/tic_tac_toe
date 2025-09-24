function createPlayer (name, marker) {
    return {name, marker};
};

function Gameboard () {
    const board = new Array(9);

    for (let i = 0; i < board.length; i++) {
        if (i%2 == 0) {
            board[i] = {value: null}
        }
        else board[i] = {value: null};
    };
    const getBoard = () => board;
  
  

    return {getBoard};
};


function GameController (playerOne = "Player One", playerTwo = "Player Two") {
    const players = [
        {
            name: playerOne.name || "Player One",
            marker: playerOne.marker || "X"
        },
        {
            name: playerTwo.name || "Player Two",
            marker: playerTwo.marker || "O"
        }
    ]; 
    let activePlayer = players[0];
    const switchPlayersTurn = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0];
    };
    const turn_div = document.querySelector("#player-turn");
    const getActivePlayer = () => activePlayer;
    turn_div.textContent = `${getActivePlayer().name}'s turn.`;
    const board = Gameboard().getBoard();
    const getBoard = ()=> board;
    const makeMove = function (box) {
        currentPlayer = getActivePlayer();
        if (board[box].value !== null) {
            alert ("Box taken by your opponent")
            console.log(`${getActivePlayer().name}'s turn.`);
            return;
        }
        board[box].value = currentPlayer.marker;
        let getCurrentBoard = () => board;
        checkWinner(board)
        screenController(board);
        switchPlayersTurn();
        turn_div.textContent = `${getActivePlayer().name}'s turn.`;
        return getCurrentBoard;
    };
    return {makeMove, getActivePlayer, getBoard};

}

function checkWinner (arrOfGameBoard) {
    const winningCombinations = [
    [0, 1, 2],
    [2, 5, 8],
    [1, 4, 7],
    [2,4,6],
    [0, 3, 6], 
    [6, 7, 8],
    [3, 4, 5],
    [0, 4, 8]
    ];
    let winner;
    winningCombinations.forEach((item) => {
        [a, b, c] = item;
        let winningSymbol = currentPlayer.marker;
    
        if(
            arrOfGameBoard[a].value == winningSymbol &&
            arrOfGameBoard[b].value == winningSymbol &&
            arrOfGameBoard[c].value == winningSymbol
        ) {
            winner = currentPlayer.name;
            console.log(`${currentPlayer.name} is the winner!`);
            resetBoard(arrOfGameBoard);
        }

    });

};


function resetBoard (board) {
    board.forEach((item) => {
        item.value = null;
    })
    console.log("Play new round");
    console.log(board);
    
};
function screenController (arr) {
    const container = document.querySelector("#container");
    container.innerHTML= ""
    arr.forEach((item, index)=> {
        const boxDiv = document.createElement("button");
        boxDiv.setAttribute("data-id", index);
        boxDiv.setAttribute("class", "box-div");
        boxDiv.textContent = item.value || "";
        container.appendChild(boxDiv);
    })
}

const container = document.querySelector("#container").addEventListener("click", (e) => {
    let selectedBox = e.target.dataset.id
    game.makeMove(selectedBox);
})

const game = GameController();
screenController(game.getBoard());












