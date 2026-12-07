BFS uses a queue checking first all the one move boards then all the two move boards and so on until all boards have been chaecked. DFS uses a stack and checks the states until a finished game, then backtracking to try other moves untill all moves have been checked.
The visited set tracks already visited boards, so that boards that can be reached in multiple ways do not need to be rechecked.they are stored as strings so they can be compared

I added an undo button, a scoreboard and an outcome counter.