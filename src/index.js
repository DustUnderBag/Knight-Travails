class ChessBoard {
  constructor(size) {
    this.size = size;
    this.matrix = ChessBoard.makeAdjMatrix(size);
    console.log("Board size: ", this.size);
    //console.log("Board matrix: ", this.matrix);
  }

  static makeAdjMatrix(size) {
    const matrix = [];
    for (let j = 0; j < size; j++) {
      matrix[j] = [];
      for (let i = 0; i < size; i++) {
        matrix[j].push(0);
      }
    }
    return matrix;
  }
}

class Vertex {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
  get pos() {
    //get position in form of an array.
    return [this.x, this.y];
  }
}

class Knight {
  //Requires Vertex instances only.
  constructor(from, to, chessBoard) {
    try {
      if (
        Object.getPrototypeOf(from) !== Vertex.prototype ||
        Object.getPrototypeOf(to) !== Vertex.prototype
      ) {
        throw new TypeError("Accepts only Vertex instances!");
      }

      if (Object.getPrototypeOf(chessBoard) !== ChessBoard.prototype) {
        throw new TypeError("Must provide a ChessBoard object!");
      }

      //Original position
      this.from = from;

      //Target position
      this.to = to;

      //Store ChessBoard object to know the limits of the board.
      this.chessBoard = chessBoard;

      console.log(`Knight:from (${this.from.pos}) to (${this.to.pos})`);
    } catch (e) {
      console.error(e);
    }
  }

  //Receives at, returns list of possible next positions.
  moves(at) {
    const up = this.#up(at);
    const down = this.#down(at);
    const left = this.#left(at);
    const right = this.#right(at);

    return [].concat(up, down, left, right);
  }

  #up(at) {
    const left = new Vertex(at.x - 1, at.y + 2);
    const right = new Vertex(at.x + 1, at.y + 2);
    console.log(left);

    return [left, right];
  }

  #down(at) {
    const left = new Vertex(at.x - 1, at.y - 2);
    const right = new Vertex(at.x + 1, at.y - 2);

    return [left, right];
  }

  #left(at) {
    const up = new Vertex(at.x - 2, at.y + 1);
    const down = new Vertex(at.x - 2, at.y - 1);

    return [up, down];
  }

  #right(at) {
    const up = new Vertex(at.x + 2, at.y + 1);
    const down = new Vertex(at.x + 2, at.y - 1);

    return [up, down];
  }
}

const chessBoard = new ChessBoard(8); //from 0 to 7, totaling 8 squares per side.

const from = new Vertex(0, 0);
const to = new Vertex(3, 3);
const knight = new Knight(from, to, chessBoard);
console.log(knight.moves(knight.from));

/*
Rules
- Knight either moves one step forward, then two step to the side, or...
- moves two steps forward, then one step to the side.
- Can face any direction.


－ Don't go beyond the board.

//Example
Generate a adjacency matrix for each path, to keep track of visited position.

Goal: from [0,0] to [3,3]
Paths:
path up1: [0,0] -> [1,2] -> [2,4]
                         -> [0,4]
                         -> [2,0]
                         -> [0,0]
                         -> [3,3]
                         -> [3,1]
                         -> [-1, 3]
                         -> [-1, 1]

path up2: [0,0] -> [2,1] -> [3,3]
                         -> [1,3]
                         -> [3,-1]
                         -> [2,-1]
                         -> [4,2]
                         -> [4,-1]
                         -> [0,2]
                         -> [0,0]

During exploring next step, if it reaches destination already, stop current path exploring,
move on to the next path.

After exploring all possible next steps, look for completed path.
if not completed yet, remove repeated positions, to avoid loop.


Pseudocode
- `knightMoves()` is given a start & end pos. e.g. [0,0], [3,3]
- nextSteps = [], meant to hold all possible next moves, generally, it contains up to 8 possible ways.
- up:[0 + 1, 0 + 2] & [0 - 1, 0 + 2] => [1, 2] & [-1, 2]
- down: [0 + 1, 0 - 2] & [0 - 1, 0 - 2] => [1, -2] & [-1, -2]
- left: [0 - 2, 0 + 1] & [0 - 2, 0 - 1] => [-2, 1] & [-2, -1]
- right: [0 + 2, 0 + 1] & [0 + 2, 0 - 1] => [2, 1] & [2, -1];

Within a single path, it won't visit the visited position, to avoid infinite series.
    



- Run a validator func to filter out position that is out of chess board range.
- x & y cannot be less than 0, and cannot be greater than board size.

nextSteps = [[1,2], [2,1]]
edges = [[0,0], []]

//Returns array of edges, by connecting the given starting point to each of possible steps.
connectVerts(start, steps) {
    const edges = [];
    for(step of steps) {
        let edge = [start, steps]
        edges.push(edge);
    }
    return edges;
}

- To store these visited paths, store them inside a graph as edge, adjacency matrix will be used for speed.
- 


const shortestPath = knightMoves([0, 0], [3,3]);

console.log(shortestPath);


*/
