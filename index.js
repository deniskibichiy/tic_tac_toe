function createPlayer (name, marker) {
    return {name, marker};
};

function Gameboard () {
    const board = new Array(9);
    for (let i = 0; i < board.length; i++) {
        board[i] = {value: null};
    };
};