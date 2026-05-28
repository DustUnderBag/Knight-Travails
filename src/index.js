class Vertex {
  constructor(x, y, index) {
    this.x = x;
    this.y = y;
  }

  get toString() {
    return `[${this.x}, ${this.y}]`;
  }

  get pos() {
    //get position in form of an array.
    return [this.x, this.y];
  }

  static stringToVertex(string) {
    //convert string "[0, 2]" into a vertex object.
    string = string.replace("[", "");
    string = string.replace("]", "");
    string = string.split(", ");

    const [x, y] = string;

    return new Vertex(parseInt(x), parseInt(y));
  }
}

class AdjacencyList {
  //Adds new list ONLY if the list isn't already here.
  #addList(pos) {
    //Don't add this position as list if it already exists.
    if (this.hasList(pos)) return;

    const name = pos.toString;
    this[name] = [];
  }

  connect(pos, nextPositions) {
    this.#addList(pos);
    const listName = pos.toString;
    this[listName] = this[listName].concat(nextPositions);
  }

  hasList(pos) {
    const name = pos.toString;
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

  //BFS used, branch into all next possible positions, until one of the paths reaches end.
  tracePath(start, end) {
    console.log("Tracing Path in progress: ");
    const pathsQueue = [[start]];

    let counter = 0;
    while (pathsQueue.length > 0) {
      let visitingPath = pathsQueue.shift();
      let lastPosition = visitingPath.at(-1);

      let allNextPositions = this.adjacencyList[lastPosition.toString];

      //console.log(`At ${counter}th iteration, visiting path `, visitingPath);
      //console.log("Next positions of ", lastPosition.toString, "is ", allNextPositions);

      for (let nextPosition of allNextPositions) {
        let newPath = visitingPath.slice();

        if (!vertIsInPath(nextPosition, visitingPath)) {
          newPath.push(nextPosition);
          pathsQueue.push(newPath);
        }

        if (nextPosition.toString === end.toString) {
          //console.log("Paths Queue: ", pathsQueue);
          console.log(`Path tracing done, took ${counter} iterations.`);
          return newPath;
        }
      }

      counter++;
    }

    //Return null, if it searches all possible paths and couldn't find solution.
    return null;
  }

  #isWithinBoard(pos) {
    const boardSize = 8;
    if (pos.x < 0 || pos.y < 0) return false;
    if (pos.x >= boardSize || pos.y >= boardSize) return false;

    return true;
  }

  /*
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
  */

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
}

function vertIsInPath(targetVert, path) {
  return path.some((vertex) => {
    if (vertex.toString === targetVert.toString) {
      //console.log(targetVert.toString, " is in ", path);
      return true;
    } else {
      return false;
    }
  });
}

function knightMoves(start, end) {
  const knight = new Knight();

  //queue of positions for knight to visit and explore reachable paths.
  const pathsQueue = [[start]];

  let loopCount = 0;
  let allNextPositions;

  while (pathsQueue.length > 0) {
    let visitingPath = pathsQueue.shift();
    let lastPosition = visitingPath.at(-1);

    //Won't compute next positions if position is already visited,
    //instead simply retrieve computed next positions from the adjList.
    if (knight.isVisited(lastPosition)) {
      //Find next possible positions.
      allNextPositions = knight.adjacencyList[lastPosition.toString];
    } else {
      allNextPositions = knight.moves(lastPosition);
    }

    for (let nextPosition of allNextPositions) {
      let newPath = visitingPath.slice();

      //Check whether this next position already exists in this path,
      //wouldn't further explore down this path to avoid infinite iterations.
      if (!vertIsInPath(nextPosition, visitingPath)) {
        newPath.push(nextPosition);
        pathsQueue.push(newPath);
      }

      //Found the end position, return this newly explored path.
      if (nextPosition.toString === end.toString) {
        const resultPath = newPath.map((vert) => vert.pos);

        console.log(`Path tracing done, took ${loopCount} iterations.`);
        console.log(
          `You made it in ${resultPath.length - 1} moves! Here's your path: `,
          resultPath,
        );
        return resultPath;
      }
    }

    loopCount++;
  }

  //Return null, if it searches all possible paths and couldn't find solution.
  return null;
}

const start = new Vertex(0, 0);
const end = new Vertex(7, 7);

const shortestPath = knightMoves(start, end);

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
