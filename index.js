function createPlayer (name, marker) {
    return {name, marker};
};

function Gameboard () {
    const board = new Array(9);

    for (let i = 0; i < board.length; i++) {
        board[i] = {value: null};
    };

    const getBoard = () => board;

    const makeMove = function (player, box) {
        const board = getBoard();
        if (board[box].value !== null) return;
        board[box].value = player.marker;
    };

    return {makeMove, getBoard};
};


function GameController (playerOne = "Player One", playerTwo = "Player Two") {
    const board = Gameboard();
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

    

}






