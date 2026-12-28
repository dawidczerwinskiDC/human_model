import { MIKRO_LINKS, type DomainLink } from './data';

interface GraphEdge {
  link: DomainLink;
  target: string;
}

function buildDirectedAdjacencyMap(links: DomainLink[]): Map<string, GraphEdge[]> {
  const adjacencyMap = new Map<string, GraphEdge[]>();

  links.forEach((link) => {
    // Forward directed edge (from -> to) unless explicitly marked 'from' only
    if (link.direction !== 'from') {
      if (!adjacencyMap.has(link.from)) adjacencyMap.set(link.from, []);
      adjacencyMap.get(link.from)!.push({ link, target: link.to });
    }

    // Reverse traversal ONLY when edge is explicitly bidirectional or reverse-directed
    if (link.direction === 'both' || link.direction === 'from') {
      if (!adjacencyMap.has(link.to)) adjacencyMap.set(link.to, []);
      adjacencyMap.get(link.to)!.push({ link, target: link.from });
    }
  });

  return adjacencyMap;
}

let cachedLinksRef: DomainLink[] | null = null;
let cachedAdjacencyMap: Map<string, GraphEdge[]> | null = null;

function getAdjacencyMap(links: DomainLink[] = MIKRO_LINKS): Map<string, GraphEdge[]> {
  if (cachedAdjacencyMap && cachedLinksRef === links) {
    return cachedAdjacencyMap;
  }
  const map = buildDirectedAdjacencyMap(links);
  if (links === MIKRO_LINKS) {
    cachedLinksRef = links;
    cachedAdjacencyMap = map;
  }
  return map;
}

/**
 * Find shortest DIRECTED path between startNode and endNode using BFS.
 * Never reverses a one-way causal edge.
 */
export function findShortestPath(
  startNode: string,
  endNode: string,
  links: DomainLink[] = MIKRO_LINKS
): { nodes: string[]; links: DomainLink[] } | null {
  if (startNode === endNode) {
    return { nodes: [startNode], links: [] };
  }

  const adj = getAdjacencyMap(links);
  const queue: Array<{ current: string; pathNodes: string[]; pathLinks: DomainLink[] }> = [
    { current: startNode, pathNodes: [startNode], pathLinks: [] }
  ];
  const visited = new Set<string>([startNode]);

  while (queue.length > 0) {
    const { current, pathNodes, pathLinks } = queue.shift()!;

    if (current === endNode) {
      return { nodes: pathNodes, links: pathLinks };
    }

    const neighbors = adj.get(current) || [];
    for (const edge of neighbors) {
      if (!visited.has(edge.target)) {
        visited.add(edge.target);
        queue.push({
          current: edge.target,
          pathNodes: [...pathNodes, edge.target],
          pathLinks: [...pathLinks, edge.link]
        });
      }
    }
  }

  return null;
}

/**
 * Detect whether a sequence of nodes contains a self-reinforcing feedback loop (cycle).
 */
export function detectFeedbackCycles(nodeSequence: string[]): string[][] {
  const cycles: string[][] = [];
  const seenIndex = new Map<string, number>();

  for (let i = 0; i < nodeSequence.length; i++) {
    const node = nodeSequence[i];
    if (seenIndex.has(node)) {
      const startIdx = seenIndex.get(node)!;
      const cycle = nodeSequence.slice(startIdx, i + 1);
      if (cycle.length >= 3) {
        cycles.push(cycle);
      }
    }
    seenIndex.set(node, i);
  }

  return cycles;
}

/**
 * Expand a raw sequence of story nodes strictly along valid DIRECTED edges.
 * Does NOT forcibly inject m1 (Jaźń/Obserwator) when metacognition is absent.
 * Records any unreachable pairs in disconnectedGaps instead of reversing causal arrows.
 */
export function expandPathToValidGraphEdges(
  rawStoryNodes: string[],
  links: DomainLink[] = MIKRO_LINKS
): {
  expandedNodes: string[];
  matchedLinks: DomainLink[];
  disconnectedGaps: Array<{ from: string; to: string }>;
  detectedCycles: string[][];
} {
  if (rawStoryNodes.length === 0) {
    return { expandedNodes: [], matchedLinks: [], disconnectedGaps: [], detectedCycles: [] };
  }

  const storyNodes = [...rawStoryNodes];
  const expandedNodes: string[] = [storyNodes[0]];
  const matchedLinks: DomainLink[] = [];
  const disconnectedGaps: Array<{ from: string; to: string }> = [];

  for (let i = 0; i < storyNodes.length - 1; i++) {
    const u = storyNodes[i];
    const v = storyNodes[i + 1];

    if (u === v) continue;

    const pathResult = findShortestPath(u, v, links);
    if (pathResult && pathResult.nodes.length > 1) {
      for (let k = 1; k < pathResult.nodes.length; k++) {
        expandedNodes.push(pathResult.nodes[k]);
      }
      matchedLinks.push(...pathResult.links);
    } else {
      // Preserve sequence honesty without fabricating a reversed causal edge
      disconnectedGaps.push({ from: u, to: v });
      expandedNodes.push(v);
    }
  }

  // Remove contiguous duplicates only (preserve non-contiguous repeats representing feedback loops)
  const deduplicatedNodes: string[] = [];
  expandedNodes.forEach((nodeId) => {
    if (deduplicatedNodes.length === 0 || deduplicatedNodes[deduplicatedNodes.length - 1] !== nodeId) {
      deduplicatedNodes.push(nodeId);
    }
  });

  return {
    expandedNodes: deduplicatedNodes,
    matchedLinks,
    disconnectedGaps,
    detectedCycles: detectFeedbackCycles(deduplicatedNodes)
  };
}
