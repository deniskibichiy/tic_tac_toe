function createPlayer (name, marker) {
    return {name, marker};
};

function Gameboard () {
    const board = new Array(9);

    for (let i = 0; i < board.length; i++) {
        board[i] = {value: null};
    };

    const getBoard = () => board;

    return {getBoard};
};


function GameController (playerOne = "Player One", playerTwo = "Player Two") {
    //playerOne = createPlayer("Denis", "X");
    //playerTwo = createPlayer("Mike", "O");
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
    let activePlayer = players[1];
    const switchPlayersTurn = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0];
    };

    const getActivePlayer = () => activePlayer;
    console.log(`${getActivePlayer().name}'s turn.`);
    const board = Gameboard().getBoard();
    const makeMove = function (box) {
        currentPlayer = getActivePlayer();
        if (board[box].value !== null) {
            console.log("Box taken by your opponent")
            console.log(`${getActivePlayer().name}'s turn.`);
            return;
        }
        board[box].value = currentPlayer.marker;
        //console.log(board);
        checkWinner(board);
        switchPlayersTurn();
        console.log(`${getActivePlayer().name}'s turn.`);
    };

    return {makeMove};

}

function checkWinner (arrOfGameBoard) {
    const winningCombinations = [
    [0, 1, 2],
    [2, 5, 8],
    [1, 4, 7],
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
    })

}


function resetBoard (board) {
    board.forEach((item) => {
        item.value = null;
    })
    console.log("Play new round");
    console.log(board);
    
}

const game = GameController();






