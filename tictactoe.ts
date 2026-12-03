// Implement a 4x4 Tic-Tac-Toe/Connect Four solver. The program should take in a representation of a 4x4 board, and tell you the winner if any.
// Victory is determined by one of five conditions:

// Vertical
// Horizontal
// Diagonal
// All Four Corner
// 2x2 box
// Implementing a UI is not necessary: we are only interested in your implementation of the win condition.
// Implement the below functions, and feel free to create any other types that you need, as well as unit tests (just tell us how to run them!). If you use AI please include your AI session transcripts. 

// class TicTacToe {
//     public checkWinner(/* {{ params, if any }} */): /*{{ return type }}*/ {};

//     public anyMovesLeft(/* {{ params, if any }} */): /*{{ return type }}*/ {};

//     public isGameOver(/* {{ params, if any }} */): /*{{ return type }}*/ {};
// }

/**
 * Assuming two players, 1 and 2. Value of cell in table can be 0 (unclaimed), 1 (player 1), or 2 (player 2). Leave the X's and O's to the frontend.
 */

class TicTacToe {
  constructor(boardState: number[][] | void) {
    if (boardState) {
      this.board = boardState;
    } else {
      this.board = Array.from({ length: 4}, () => Array(4).fill(0));
    }
  };

  private board: number[][];

  public clearBoard(): void {
    this.board = Array.from({ length: 4}, () => Array(4).fill(0));
  }

  public makeMove(boardState: number[][]): void|string {
    this.validateBoard(boardState);
    this.board = boardState;
    const winner = this.checkWinner();
    if (winner) return `Player ${winner} wins!`;
    if (this.isGameOver()) return `Draw!`;
  }

  /**
   * Check win conditions
   * Could make this more DRY, but trying to not spend too much time on it.
   * @returns number  winning player or 0 for ongoing game
   */
  public checkWinner(): number {
    let winner;
    /**
     * win conditions are:
     * * vertical: [n][x] are all same
     * * horizontal: [y][n] are all the same
     * * diagonal: [0][0], [1][1], [2][2], [3][3] OR [3][0], [2][1], [1][2], [0][3]
     * * corners: [0][0], [0][3], [3][0], [3][3]
     * * square: [n][m], [n+1][m], [n][m+1], [n+1][m+1]
     */

    // vertical win
    const inverted: number[][] = Array.from({ length: 4}, () => Array(4).fill(0));
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 4; x++) {
        inverted[x][y] = this.board[y][x];
      }
    }
    // loop again
    for (let x = 0; x < 4; x++) {
      winner = [1, 2].find(p => inverted[x].every(v => v === p));
      if (winner) return winner;
    }

    // horizontal win
    for (let y = 0; y < 4; y++) {
      winner = [1, 2].find(p => this.board[y].every(v => v === p));
      if (winner) return winner;
    }

    // diagonal win
    winner = [1, 2].find(player => {
      return [this.board[0][0], this.board[1][1], this.board[2][2], this.board[3][3]].every(v => v === player) ||
             [this.board[0][3], this.board[1][2], this.board[2][1], this.board[3][0]].every(v => v === player)
    });
    if (winner) return winner;

    // check corner win
    winner = [1, 2].find(player => [this.board[0][0], this.board[0][3], this.board[3][0], this.board[3][3]].every(v => v === player));
    if (winner) return winner;

    // square win
    for (let y = 0; y < 3; y++) { // only go to 3 because we'll be looking one over
      for (let x = 0; x < 3; x++) {
        winner = [1, 2].find(player => {
          return [this.board[y][x], this.board[y+1][x], this.board[y][x+1], this.board[y+1][x+1]].every(v => v === player);
        });
        if (winner) return winner;
      }
    }

    // no win
    return 0;
  };
  
  /**
   * Determine if there are blank spaces left
   * Could theoretically check the spaces to determine at what point the open spaces could not 
   *  combine with taken spaces to form a win, but that seems out of scope.
   * @returns boolean whether or not there are valid moves left
   */
  public anyMovesLeft(): boolean {
    return this.board.some((rows) => rows.some((value) => value === 0));
  };

  /**
   * Check if the game is over
   * @returns boolean whether or not game continues
   */
  public isGameOver(): boolean {
    if (this.checkWinner() !== 0) return true;
    if (!this.anyMovesLeft()) return true;
    return false;
  };

  /**
   * Check incoming board against current board to determine if a move is legal
   * @throws Error
   */
  private validateBoard(incomingBoardState: number[][]): void {
    const changedVal = incomingBoardState.reduce((acc, rows, y) => {
      rows.findIndex((value, x) => {
        if (value !== this.board[y][x]) {
          acc[0] = x;
          acc[1] = y;
          return true;
        }
        return false;
      });
      return acc;
    }, [0,0]);
    const [x, y] = changedVal;
    if (![1,2].includes(incomingBoardState[y][x])) {
      throw new Error("Input out of bounds.");
    }
    if (this.board[y][x] !== 0) {
      throw new Error("Cannot claim space: already claimed.");
    }
  };
}

// run tests
(() => {
  const case1 = [
    [1,2,0,0],
    [1,2,2,0],
    [1,0,0,0],
    [1,0,0,0]
  ];
  const case2 = [
    [1,1,1,1],
    [2,2,2,0],
    [0,0,0,0],
    [0,0,0,0]
  ];
  const case3 = [
    [2,1,2,0],
    [2,2,1,0],
    [0,0,2,1],
    [0,0,0,2]
  ];
  const case4 = [
    [1,2,0,1],
    [0,2,2,0],
    [0,0,0,0],
    [1,0,0,1]
  ];
  const case5 = [
    [1,2,2,0],
    [1,2,2,0],
    [1,1,0,0],
    [0,0,0,0]
  ];
  const case6 = [
    [1,2,1,1],
    [1,2,2,2],
    [1,1,2,1],
    [2,1,2,2]
  ];

  const testBoard = new TicTacToe();
  console.log('Expect player 1:', testBoard.makeMove(case1));
  testBoard.clearBoard();
  console.log('Expect player 1:', testBoard.makeMove(case2));
  testBoard.clearBoard();
  console.log('Expect player 2:', testBoard.makeMove(case3));
  testBoard.clearBoard();
  console.log('Expect player 1:', testBoard.makeMove(case4));
  testBoard.clearBoard();
  console.log('Expect player 2:', testBoard.makeMove(case5));
  testBoard.clearBoard();
  console.log('Expect draw:', testBoard.makeMove(case6));
  testBoard.clearBoard();


  const testError = (x: number, y: number, val: number) => {
    const board = [
      [1,2,0,0],
      [1,2,0,0],
      [1,0,0,0],
      [0,0,0,0]
    ];
    const game = new TicTacToe(board);
    const changeBoard = [
      [1,2,0,0],
      [1,2,0,0],
      [1,0,0,0],
      [0,0,0,0]
    ];
    changeBoard[x][y] = val;
    try {
      game.makeMove(changeBoard);
    } catch (err: unknown) {
      if (err instanceof Error)
        console.log(err.message);
      else 
        console.error('Unexpected error', err);
    }
  }
  // one
  testError(1, 0, 2);
  testError(3, 2, 7);
})();
