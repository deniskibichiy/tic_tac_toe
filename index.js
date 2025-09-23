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
    //const board = Gameboard.getBoard();
    playerOne = createPlayer("Denis", "X");
    playerTwo = createPlayer("Mike", "O");
    const players = [
        {
            name: playerOne.name,
            marker: playerOne.marker
        },
        {
            name: playerTwo.name,
            marker: playerTwo.marker
        }
    ]; 
    let activePlayer = players[0];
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
        console.log(board);
        switchPlayersTurn();
        console.log(`${getActivePlayer().name}'s turn.`);
    };
   
    return {makeMove};

}

const denis = createPlayer("Denis", "X");
const elvis = createPlayer("Elvis", "O");
const game = GameController();








