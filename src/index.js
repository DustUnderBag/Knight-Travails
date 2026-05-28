class Vertex {
  static toString(array) {
    return `[${array[0]}, ${array[1]}]`;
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

    const vertex = string.map((item) => parseInt(item));
    return vertex;
  }
}

class AdjacencyList {
  //Adds new list ONLY if the list isn't already here.
  #addList(pos) {
    //Don't add this position as list if it already exists.
    if (this.hasList(pos)) return;

    const name = Vertex.toString(pos);
    this[name] = [];
  }

  connect(pos, nextPositions) {
    this.#addList(pos);
    const listName = Vertex.toString(pos);
    this[listName] = this[listName].concat(nextPositions);
  }

  hasList(pos) {
    const name = Vertex.toString(pos);
    return name in this;
  }
}

class Knight {
  constructor() {
    this.adjacencyList = new AdjacencyList();
  }

  //Receives at, returns list of possible next positions.
  moves(from) {
    const up = this.#up(from);
    const down = this.#down(from);
    const left = this.#left(from);
    const right = this.#right(from);

    //Combine all positions as one array.
    let nextPositions = [].concat(up, down, left, right);

    //Exclude out of range positions.
    nextPositions = nextPositions.filter(this.#isWithinBoard);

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

  //recursively path tracing from end to start.
  computeShortestPath(start, end, adj) {
    const paths = [];
    paths.push([start]);

    console.log("Paths: ", paths);

    let counter = 0;
    while (paths.length < 5) {
      console.log(counter, paths);
      let firstPath = paths.shift();

      let lastPosition = firstPath.at(-1);
      console.log("Last Position: ", Vertex.toString(lastPosition));

      let nextPositions = adj[Vertex.toString(lastPosition)];
      console.log("Next Pos: ", nextPositions);

      for (let position of nextPositions) {
        //Clone the first path.
        let newPath = firstPath.slice();

        if (newPath.includes(Vertex.toString(position))) {
          newPath.push(position);
          paths.push(newPath);
        }
      }

      counter++;
    }
    return null;
  }

  #isWithinBoard(pos) {
    const boardSize = 8;
    if (pos[0] < 0 || pos[1] < 0) return false;
    if (pos[0] >= boardSize || pos[1] >= boardSize) return false;

    return true;
  }

  /*
  #up(from) {
    return [[from[0], from[1] + 1]];
  }

  #down(from) {
    return [[from[0], from[1] - 1]];
  }

  #left(from) {
    return [[from[0] - 1, from[1]]];
  }

  #right(from) {
    return [[from[0] + 1, from[1]]];
  }
  */

  #up(from) {
    const left = [from[0] - 1, from[1] + 2];
    const right = [from[0] + 1, from[1] + 2];

    return [left, right];
  }

  #down(from) {
    const left = [from[0] - 1, from[1] - 2];
    const right = [from[0] + 1, from[1] - 2];

    return [left, right];
  }

  #left(from) {
    const up = [from[0] - 2, from[1] + 1];
    const down = [from[0] - 2, from[1] - 1];

    return [up, down];
  }

  #right(from) {
    const up = [from[0] + 2, from[1] + 1];
    const down = [from[0] + 2, from[1] - 1];

    return [up, down];
  }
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

    //Find next possible positions.
    nextSteps = knight.moves(visit);

    let stringifiedSteps = nextSteps.map((step) => Vertex.toString(step));

    //If end is found, exit loop.
    if (stringifiedSteps.includes(Vertex.toString(end))) {
      //Out of loop, build shortest path by tracing from end back to start.
      console.log(knight.adjacencyList);
      console.log(
        "Number of Lists: ",
        Object.keys(knight.adjacencyList).length,
      );
      console.log("found goal: ", end, "Loop Count: ", loopCount);
      break;
    }
    //Push positions to visit later into queue.
    queue = queue.concat(nextSteps);

    loopCount++;
  }

  //Initialize path.
  //let path = [visit, end];

  path = knight.computeShortestPath(start, end, knight.adjacencyList);

  console.log(
    `You made it in ${path.length - 1} moves! Here's your path:`,
    path,
  );
  return path;
}

const start = [1, 6];
const end = [4, 1];

const shortestPath = knightMoves(start, end);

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
