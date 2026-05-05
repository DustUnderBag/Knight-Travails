class Vertex {
  constructor(x, y, index) {
    this.x = x;
    this.y = y;
  }

  get name() {
    return `[${this.x}, ${this.y}]`;
  }

  get pos() {
    //get position in form of an array.
    return [this.x, this.y];
  }
}

class AdjacencyList {
  //Adds new list ONLY if the list isn't already here.
  #addList(pos) {
    //Don't add this position as list if it already exists.
    if (this.hasList(pos)) return;

    const name = pos.name;
    this[name] = [];
  }

  connect(pos, nextPositions) {
    this.#addList(pos);
    const listName = pos.name;
    this[listName] = this[listName].concat(nextPositions);
  }

  hasList(pos) {
    const name = pos.name;
    return name in this;
  }
}

class Knight {
  constructor() {
    this.adjacencyList = new AdjacencyList();
  }

  //Receives at, returns list of possible next positions.
  moves(from) {
    //console.log(this);
    const up = this.#up(from);
    const down = this.#down(from);
    const left = this.#left(from);
    const right = this.#right(from);

    //Combine all positions as one array.
    let nextPositions = [].concat(up, down, left, right);

    //Exclude out of range positions.
    nextPositions = nextPositions.filter(this.#isWithinBoard.bind(this));

    this.updateAdjacencyList(from, nextPositions);
    return nextPositions;
  }

  updateAdjacencyList(from, nextPositions) {
    //Record adjacency to the adjacency list.
    this.adjacencyList.connect(from, nextPositions);
  }

  isVisited(pos) {
    return this.adjacencyList.hasList(pos);
  }

  #isWithinBoard(pos) {
    const boardSize = 4;
    if (pos.x < 0 || pos.y < 0) return false;
    if (pos.x >= boardSize || pos.y >= boardSize) return false;

    return true;
  }

  #up(from) {
    return [new Vertex(from.x, from.y + 1)];
  }

  #down(from) {
    return [new Vertex(from.x, from.y - 1)];
  }

  #left(from) {
    return [new Vertex(from.x - 1, from.y)];
  }

  #right(from) {
    return [new Vertex(from.x + 1, from.y)];
  }

  /*
  #up(from) {
    const left = new Vertex(from.x - 1, from.y + 2);
    const right = new Vertex(from.x + 1, from.y + 2);

    return [left, right];
  }

  #down(from) {
    const left = new Vertex(from.x - 1, from.y - 2);
    const right = new Vertex(from.x + 1, from.y - 2);

    return [left, right];
  }

  #left(from) {
    const up = new Vertex(from.x - 2, from.y + 1);
    const down = new Vertex(from.x - 2, from.y - 1);

    return [up, down];
  }

  #right(from) {
    const up = new Vertex(from.x + 2, from.y + 1);
    const down = new Vertex(from.x + 2, from.y - 1);

    return [up, down];
  }
  */
}

function knightMoves(start, end) {
  const knight = new Knight();

  //queue of positions for knight to visit and explore reachable paths.
  let queue = [start];
  let visit;
  let nextSteps;

  let loopCount = 0;
  while (queue.length !== 0) {
    //console.log("loopCount: ", loopCount, queue);
    //position to visit, then remove it from the queue.
    visit = queue.shift();

    //Won't revisit positions the knight already visited.
    if (knight.isVisited(visit)) continue;

    console.log(loopCount);

    //Find next possible positions.
    nextSteps = knight.moves(visit);

    //Push positions to visit later into queue.
    queue = queue.concat(nextSteps);

    loopCount++;
  }

  console.log(knight.adjacencyList);
}

const start = new Vertex(0, 0);
const end = new Vertex(3, 3);

const shortestPath = knightMoves(start, end);
console.log(shortestPath);

//console.log(knight.adjacencyList);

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
