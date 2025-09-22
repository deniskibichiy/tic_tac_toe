# tic_tac_toe
A Tic Tac Toe game you can play in your browser

# Gameboard
* An object that contains the gameboard which is created using an array of 9 objects with each object containing `value: token` pairs. The token is the representation of each player's marker. The logic of this is that for the player to make a move, the box they select must be empty, such that it's value is null. By the end of the game, the values of each box will checked against all the winning conditions such that when a player achieves a column, a row, or a diagnol with all their markers, they are declared the winner. 
* Inside the GameBoard module is also the logic for a player to make a move. For this, the logic is that the function processing the player's move takes in two parameters, which includes the player and the box they select. Before anything is processed, first the array is checked to ensure that the box selected by the player is empty (has a value of null). The player in this case is a prototype created from the player object and so with it is has a marker, which will then be set as the object's value for the specific index of the box they select and the player's name which will be used to announce whether they won. 
* 

# GameController
* The gamecontroller will be responsible for controlling the flow and the state where 
