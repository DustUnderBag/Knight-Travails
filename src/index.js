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

  #isWithinBoard(pos) {
    const boardSize = 8;
    if (pos.x < 0 || pos.y < 0) return false;
    if (pos.x >= boardSize || pos.y >= boardSize) return false;

    return true;
  }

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
  return path.some((vertex) => vertex.toString === targetVert.toString);
}

export function knightMoves(start, end) {
  start = new Vertex(start[0], start[1]);
  end = new Vertex(end[0], end[1]);

  const knight = new Knight();

  //queue of positions for knight to visit and explore reachable paths.
  const pathsQueue = [[start]];

  //To evaluate performance of algorithm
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
