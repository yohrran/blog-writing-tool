const graph = {
  A: ["B", "C"],
  B: ["A", "D"],
  C: ["A", "G", "H", "I"],
  D: ["B", "E", "F"],
  E: ["D"],
  F: ["D"],
  G: ["C"],
  H: ["C"],
  I: ["C", "J"],
  J: ["I"],
};

console.log(Object.values(graph["A"]));

function bfs(graph, startNode) {
  const visited = [];
  let needVisit = [];

  needVisit.push(startNode);

  while (needVisit.length !== 0) {
    let node = needVisit.shift();

    if (!visited.includes(node)) {
      visited.push(node);
      needVisit = [...needVisit, ...graph[node]];
    }
  }
  console.log(visited);
  return visited;
}

bfs(graph, "A");

//bfs는 선입선출로 queue를 사용, 같은 라인에 있는 노드르 먼저 파악 후
//그 다음으로 넘어간다

function dfs(graph, startNode) {
  const visited = [];
  let needVisitStack = [];

  needVisitStack.push(startNode);

  while (needVisitStack.length !== 0) {
    const node = needVisitStack.pop();

    if (!visited.includes(node)) {
      visited.push(node);
      needVisitStack = [...needVisitStack, ...graph[node]];
    }
  }
  console.log(visited);
  return visited;
}

dfs(graph, "A");
//dfs는 선입후출이다 그래서 가장 깊이 들어가서 깊이있는 것을 탐색 후 돌아온다.
//스택을 이용
