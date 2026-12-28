import './style.css';
import { Network, type Options, type Edge, type Node } from 'vis-network';
import { DataSet } from 'vis-data';
import { createIcons, icons } from 'lucide';
import { MIKRO_NODES, MAKRO_NODES, MIKRO_LINKS, MAKRO_LINKS, type DomainNode, type DomainLink } from './data';
import { TracerAnimationController } from './tracerAnimation';
import { AiTracerPanel } from './ui/aiTracerPanel';
import { checkForOpenRouterAuthCallback } from './openrouterAuth';
import { ConstellationController } from './constellationController';
import { NODE_CONSTELLATIONS, type NodeSatellite } from './satelliteData';

createIcons({ icons });

const isMobile = window.innerWidth < 768 || /Mobi|Android/i.test(navigator.userAgent);

let network: Network | null = null;
let currentMode: 'MIKRO' | 'MAKRO' = 'MIKRO';
let nodesDataSet = new DataSet<Node>([]);
let edgesDataSet = new DataSet<Edge>([]);
let chaosInterval: number | null = null;
let clearSelection: (() => void) | null = null;
let tracerController: TracerAnimationController | null = null;
let aiPanel: AiTracerPanel | null = null;
const constellationController = new ConstellationController(isMobile);
let jumpToNodeFn: ((targetMode: 'MIKRO' | 'MAKRO', nodeId: string) => void) | null = null;
let selectCurrentNodeFn: ((nodeId: string, openPanel?: boolean) => void) | null = null;

// Opaque dark-blended fills prevent edges/arrowheads from bleeding inside node circles
const colors = {
  cognitive: { border: '#00e5ff', background: '#0c232d', glow: '#00e5ff' },
  physiological: { border: '#00ffaa', background: '#0b2520', glow: '#00ffaa' },
  emotional: { border: '#ff007f', background: '#290d1f', glow: '#ff007f' },
  executive: { border: '#ffaa00', background: '#281d0c', glow: '#ffaa00' },
  environmental: { border: '#8888ff', background: '#171930', glow: '#8888ff' },
  awareness: { border: '#ffffff', background: '#202530', glow: '#ffffff' }
};

export function mapNode(dn: DomainNode): Node {
  const g = dn.group as keyof typeof colors || 'environmental';
  const c = colors[g];
  
  let node: Node = {
    id: dn.id,
    label: dn.title,
    shape: 'dot',
    size: 25,
    font: {
      color: '#ffffff',
      size: 14,
      face: 'Inter',
      strokeWidth: 4,
      strokeColor: '#0f1218',
      background: 'rgba(15, 18, 24, 0.75)'
    },
    color: {
      border: c.border,
      background: c.background,
      highlight: { border: '#fff', background: c.border }
    },
    shadow: isMobile ? false : { enabled: true, color: c.glow, size: 20, x: 0, y: 0 }
  };

  if (dn.id === 'm1') {
    node.physics = false;
    node.x = 0;
    node.y = 0;
    node.size = 35;
  }

  if (dn.id === 'ma9') {
    node.size = 33;
  }
  if (dn.id === 'ma10') {
    node.size = 28;
  }
  if (dn.id === 'ma1') {
    node.size = 35;
  }

  return node;
}

export function mapEdge(dl: DomainLink): Edge {
  const dir = dl.direction || 'to';
  let arrowsConfig: any = false;

  if (dir === 'to') {
    arrowsConfig = { to: { enabled: true, scaleFactor: 0.75 } };
  } else if (dir === 'from') {
    arrowsConfig = { from: { enabled: true, scaleFactor: 0.75 } };
  } else if (dir === 'both') {
    arrowsConfig = {
      to: { enabled: true, scaleFactor: 0.75 },
      from: { enabled: true, scaleFactor: 0.75 }
    };
  }

  let edge: Edge = {
    id: dl.id || `${dl.from}-${dl.to}-${dl.type}`,
    from: dl.from,
    to: dl.to,
    label: dl.label,
    arrows: arrowsConfig,
    font: { color: 'rgba(0,0,0,0)', size: 0, strokeWidth: 0, face: 'Inter', align: 'middle' },
    shadow: isMobile ? false : { enabled: true, size: 10, x: 0, y: 0 },
    smooth: { enabled: true, type: 'curvedCW', roundness: 0.2 }
  };

  switch (dl.type) {
    case 'flow':
      edge.color = { color: 'rgba(255, 255, 255, 0.25)', highlight: '#ffffff' };
      edge.width = 1.5;
      break;
    case 'awareness':
      edge.color = { color: 'rgba(255, 255, 255, 0.4)', highlight: '#ffffff' };
      edge.dashes = [5, 5];
      edge.physics = false;
      edge.width = 1;
      if (!isMobile) edge.shadow = { enabled: true, color: '#ffffff', size: 10, x: 0, y: 0 };
      break;
    case 'override':
      edge.color = { color: '#00e5ff', highlight: '#00e5ff' };
      edge.width = 3;
      if (!isMobile) edge.shadow = { enabled: true, color: '#00e5ff', size: 10, x: 0, y: 0 };
      break;
    case 'conflict':
      edge.color = { color: '#ff003c', highlight: '#ff003c' };
      edge.width = 2;
      edge.dashes = [10, 5];
      edge.length = 300;
      if (!isMobile) edge.shadow = { enabled: true, color: '#ff003c', size: 10, x: 0, y: 0 };
      break;
  }

  return edge;
}

function renderNetwork(mode: 'MIKRO' | 'MAKRO') {
  const container = document.getElementById('network-canvas');
  if (!container) return;
  
  if (chaosInterval) {
    clearInterval(chaosInterval);
    chaosInterval = null;
  }

  if (network) {
    network.destroy();
    network = null;
  }

  const sourceNodes = mode === 'MIKRO' ? MIKRO_NODES : MAKRO_NODES;
  const sourceLinks = mode === 'MIKRO' ? MIKRO_LINKS : MAKRO_LINKS;

  nodesDataSet = new DataSet<Node>([]);
  edgesDataSet = new DataSet<Edge>([]);
  
  const initialNodes = sourceNodes.map(mapNode);
  
  if (mode === 'MIKRO') {
    const categoryOrder = ['cognitive', 'emotional', 'executive', 'physiological', 'environmental'];
    
    const outerNodes = initialNodes.filter(node => node.id && node.id !== 'm1' && !node.id.toString().startsWith('ma'));
    
    outerNodes.sort((a, b) => {
      const dnA = sourceNodes.find(n => n.id === a.id);
      const dnB = sourceNodes.find(n => n.id === b.id);
      const gA = dnA?.group || 'environmental';
      const gB = dnB?.group || 'environmental';
      
      const idxA = categoryOrder.indexOf(gA);
      const idxB = categoryOrder.indexOf(gB);
      
      if (idxA !== idxB) {
        return idxA - idxB;
      }
      
      const numA = parseInt(a.id!.toString().replace(/\D/g, '')) || 0;
      const numB = parseInt(b.id!.toString().replace(/\D/g, '')) || 0;
      return numA - numB;
    });

    const totalOuter = outerNodes.length;
    const radius = 460;
    
    outerNodes.forEach((node, index) => {
      const angle = -Math.PI / 2 + (index * 2 * Math.PI) / totalOuter;
      node.x = Math.cos(angle) * radius;
      node.y = Math.sin(angle) * radius;
      node.physics = false;
    });
  } else {
    // Deterministic, balanced harmonic ring layout for MAKRO so all 11 nodes (including ma9 & ma10) frame cleanly
    const makroOrder = ['ma1', 'ma2', 'ma5', 'ma3', 'ma4', 'ma6', 'ma7', 'ma9', 'ma8', 'ma11', 'ma10'];
    const radiusX = isMobile ? 250 : 370;
    const radiusY = isMobile ? 280 : 280;
    initialNodes.forEach((node) => {
      const idx = makroOrder.indexOf(String(node.id));
      const orderIdx = idx >= 0 ? idx : 0;
      const angle = -Math.PI / 2 + (orderIdx * 2 * Math.PI) / makroOrder.length;
      node.x = Math.cos(angle) * radiusX;
      node.y = Math.sin(angle) * radiusY;
      node.physics = false;
    });
  }

  nodesDataSet.add(initialNodes);
  edgesDataSet.add(sourceLinks.map(mapEdge));

  const options: Options = {
    nodes: { borderWidth: 2 },
    edges: { hoverWidth: 2, selectionWidth: 3 },
    physics: {
      solver: 'forceAtlas2Based',
      forceAtlas2Based: {
        gravitationalConstant: -100,
        centralGravity: 0.005,
        springLength: 150,
        springConstant: 0.05,
        damping: 0.1
      },
      stabilization: { iterations: 100 }
    },
    interaction: { hover: !isMobile, tooltipDelay: 200 }
  };

  network = new Network(container, { nodes: nodesDataSet, edges: edgesDataSet }, options);
  constellationController.attach(network, nodesDataSet, edgesDataSet);
  document.getElementById('node-context-bar')?.classList.add('hidden');
  document.body.classList.remove('has-node-ctx');

  // Auto-fit full graph cleanly inside viewport with generous safe margins for top bar & AI dock
  const fitGraphSafely = () => {
    if (!network || constellationController.getState()) return;
    try {
      network.fit({ animation: false });
      const currentScale = network.getScale();
      const targetScale = currentScale * (isMobile ? 0.84 : 0.86);
      const viewPos = network.getViewPosition();
      network.moveTo({
        position: { x: viewPos.x, y: viewPos.y - 10 },
        scale: targetScale,
        animation: { duration: 280, easingFunction: 'easeOutQuad' }
      });
    } catch {}
  };
  window.setTimeout(fitGraphSafely, 60);

  if (!tracerController) {
    tracerController = new TracerAnimationController(
      network,
      nodesDataSet,
      edgesDataSet,
      sourceNodes,
      sourceLinks,
      mapNode,
      mapEdge
    );
    aiPanel = new AiTracerPanel(tracerController);
  } else {
    tracerController.updateReferences(
      network,
      nodesDataSet,
      edgesDataSet,
      sourceNodes,
      sourceLinks,
      mapNode,
      mapEdge
    );
  }

  let selectedNodeId: string | null = null;
  let selectedEdgeId: string | null = null;
  let nodeViewMode: 'constellation' | 'relations' = 'constellation';

  const setContextBar = (nodeData: DomainNode | null) => {
    const bar = document.getElementById('node-context-bar');
    if (!bar) return;

    if (!nodeData) {
      bar.classList.add('hidden');
      document.body.classList.remove('has-node-ctx');
      return;
    }

    document.body.classList.add('has-node-ctx');

    const labelEl = document.getElementById('ctx-node-label');
    const constBtn = document.getElementById('btn-mode-constellation');
    const constLabelEl = document.getElementById('ctx-constellation-label');
    const relBtn = document.getElementById('btn-mode-relations');

    const constellation = mode === 'MIKRO' ? NODE_CONSTELLATIONS[nodeData.id] : undefined;
    if (labelEl) labelEl.textContent = nodeData.title;

    if (constBtn && constLabelEl) {
      if (constellation) {
        constBtn.classList.remove('hidden');
        constLabelEl.textContent = `${constellation.title} (${constellation.satellites.length})`;
        constBtn.classList.toggle('active', nodeViewMode === 'constellation');
      } else {
        constBtn.classList.add('hidden');
      }
    }

    if (relBtn) {
      relBtn.classList.toggle('active', !constellation || nodeViewMode === 'relations');
    }

    bar.classList.remove('hidden');
    createIcons({ icons });
  };

  const renderCrossScaleChips = (nodeData: DomainNode) => {
    const navEl = document.getElementById('cross-scale-nav');
    const labelEl = document.getElementById('cross-scale-label');
    const chipsEl = document.getElementById('cross-scale-chips');
    if (!navEl || !chipsEl || !labelEl) return;

    const related = nodeData.relatedCrossScale || [];
    if (related.length === 0) {
      navEl.classList.add('hidden');
      return;
    }

    const targetMode: 'MIKRO' | 'MAKRO' = mode === 'MIKRO' ? 'MAKRO' : 'MIKRO';
    const targetPool = targetMode === 'MIKRO' ? MIKRO_NODES : MAKRO_NODES;
    labelEl.textContent = `Powiązania w skali ${targetMode}:`;
    chipsEl.innerHTML = '';

    related.forEach((relId) => {
      const targetNode = targetPool.find((n) => n.id === relId);
      if (!targetNode) return;
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'cross-scale-chip';
      chip.innerHTML = `<span class="cs-id">${targetNode.id}</span><span>${targetNode.title}</span><i data-lucide="arrow-up-right"></i>`;
      chip.addEventListener('click', () => {
        jumpToNodeFn?.(targetMode, targetNode.id);
      });
      chipsEl.appendChild(chip);
    });

    navEl.classList.remove('hidden');
    createIcons({ icons });
  };

  const showNodeInPanel = (nodeData: DomainNode) => {
    document.getElementById('satellite-card-view')?.classList.add('hidden');
    document.getElementById('standard-card-view')?.classList.remove('hidden');
    document.getElementById('btn-sat-back')?.classList.add('hidden');
    document.getElementById('sat-tag-badge')?.classList.add('hidden');
    document.getElementById('relation-nodes-nav')?.classList.add('hidden');
    document.getElementById('node-title')!.textContent = nodeData.title;
    document.getElementById('node-desc')!.textContent = nodeData.description;
    document.getElementById('node-psych')!.textContent = nodeData.psychology;
    document.getElementById('node-phil')!.textContent = nodeData.philosophy;
    document.getElementById('node-sci')!.textContent = nodeData.science;
    document.getElementById('node-lifehack')!.textContent = nodeData.lifehack;
    renderCrossScaleChips(nodeData);
  };

  const showSatelliteInPanel = (sat: NodeSatellite, parentNode: DomainNode) => {
    const constellation = NODE_CONSTELLATIONS[parentNode.id];
    document.getElementById('standard-card-view')?.classList.add('hidden');
    document.getElementById('satellite-card-view')?.classList.remove('hidden');

    const backBtn = document.getElementById('btn-sat-back');
    const backLabel = document.getElementById('sat-back-label');
    if (backBtn && backLabel) {
      backLabel.textContent = `Wróć do: ${parentNode.title}`;
      backBtn.classList.remove('hidden');
      backBtn.onclick = () => {
        constellationController.selectSatellite(null);
        showNodeInPanel(parentNode);
      };
    }

    const tagBadge = document.getElementById('sat-tag-badge');
    if (tagBadge) {
      tagBadge.textContent = sat.tag;
      tagBadge.style.borderColor = sat.color;
      tagBadge.style.color = sat.color;
      tagBadge.classList.remove('hidden');
    }

    document.getElementById('node-title')!.textContent = sat.label;
    document.getElementById('node-desc')!.textContent = sat.summary;
    document.getElementById('sat-signal')!.textContent = sat.signal;
    document.getElementById('sat-mechanism')!.textContent = sat.mechanism;
    document.getElementById('sat-protocol')!.textContent = sat.protocol;

    const sibTitle = document.getElementById('sat-siblings-title');
    const sibWrap = document.getElementById('sat-siblings-chips');
    if (constellation && sibTitle && sibWrap) {
      sibTitle.textContent = `${constellation.title} (${constellation.satellites.length})`;
      sibWrap.innerHTML = '';
      constellation.satellites.forEach((sib) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = `sat-sibling-chip ${sib.id === sat.id ? 'active' : ''}`;
        chip.style.setProperty('--sat-c', sib.color);
        chip.textContent = sib.label;
        chip.addEventListener('click', () => {
          constellationController.selectSatellite(sib.id);
          showSatelliteInPanel(sib, parentNode);
        });
        sibWrap.appendChild(chip);
      });
    }

    document.getElementById('side-panel')?.classList.remove('hidden');
    document.getElementById('details-bar')?.classList.add('hidden');
    createIcons({ icons });
  };

  const dimAllExceptParentForConstellation = (parentId: string) => {
    nodesDataSet.update(
      sourceNodes.map((dn) => {
        const mapped = mapNode(dn);
        if (dn.id === parentId) {
          return {
            id: dn.id,
            hidden: false,
            label: '',
            color: mapped.color,
            shadow: mapped.shadow,
            font: { size: 0, color: 'rgba(0,0,0,0)' }
          };
        }
        return {
          id: dn.id,
          hidden: true
        };
      })
    );

    edgesDataSet.update(
      sourceLinks.map((dl) => {
        const edgeId = dl.id || `${dl.from}-${dl.to}-${dl.type}`;
        return {
          id: edgeId,
          hidden: true
        };
      })
    );
  };

  const activateNodeConstellation = (nodeData: DomainNode) => {
    nodeViewMode = 'constellation';
    dimAllExceptParentForConstellation(nodeData.id);
    constellationController.expand(nodeData.id);
    showNodeInPanel(nodeData);
    setContextBar(nodeData);
    // Keep floating edge Details tab hidden whenever Node Context Bar is visible (no overlap!)
    document.getElementById('details-bar')?.classList.add('hidden');
    document.getElementById('side-panel')?.classList.add('hidden');
  };

  const activateNodeRelations = (nodeData: DomainNode, domPos?: { x: number; y: number }) => {
    nodeViewMode = 'relations';
    constellationController.collapseImmediate();
    resetHighlight();
    highlightNode(nodeData.id, domPos || { x: window.innerWidth / 2, y: window.innerHeight / 2 });
    showNodeInPanel(nodeData);
    setContextBar(nodeData);
    document.getElementById('details-bar')?.classList.add('hidden');
    document.getElementById('side-panel')?.classList.add('hidden');
  };

  const btnModeConst = document.getElementById('btn-mode-constellation');
  const btnModeRel = document.getElementById('btn-mode-relations');
  const btnModeDetails = document.getElementById('btn-mode-details');
  const btnCtxClose = document.getElementById('btn-ctx-close');

  if (btnModeConst) {
    btnModeConst.onclick = () => {
      if (!selectedNodeId) return;
      const nd = sourceNodes.find((n) => n.id === selectedNodeId);
      if (nd && constellationController.hasConstellation(nd.id)) {
        activateNodeConstellation(nd);
      }
    };
  }
  if (btnModeRel) {
    btnModeRel.onclick = () => {
      if (!selectedNodeId) return;
      const nd = sourceNodes.find((n) => n.id === selectedNodeId);
      if (nd) activateNodeRelations(nd);
    };
  }
  if (btnModeDetails) {
    btnModeDetails.onclick = () => {
      document.getElementById('side-panel')?.classList.remove('hidden');
      document.getElementById('details-bar')?.classList.add('hidden');
      createIcons({ icons });
    };
  }
  if (btnCtxClose) {
    btnCtxClose.onclick = () => {
      clearSelection?.();
    };
  }

  const highlightNode = (nodeId: string, clickDOMPos: {x: number, y: number}) => {
    if (nodeId.toString().startsWith('anchor_') || nodeId.toString().startsWith('sat_')) return;

    const connectedEdges = network!.getConnectedEdges(nodeId).filter((id: any) => !id.toString().startsWith('tether_') && !id.toString().startsWith('satedge_'));
    const connectedNodes = network!.getConnectedNodes(nodeId).filter((id: any) => !id.toString().startsWith('anchor_') && !id.toString().startsWith('sat_')) as string[];

    nodesDataSet.update(nodesDataSet.get().filter(n => n.id === nodeId || connectedNodes.includes(n.id as string)).map(n => {
        const dn = sourceNodes.find(src => src.id === n.id);
        if (!dn) return { id: n.id };
        const mapped = mapNode(dn);
        return { id: n.id, color: mapped.color, font: mapped.font };
    }));

    edgesDataSet.update(connectedEdges.map(edgeId => {
        const dl = sourceLinks.find(src => (src.id || `${src.from}-${src.to}-${src.type}`) === edgeId);
        if (dl) {
          const mapped = mapEdge(dl);
          return {
            id: edgeId,
            color: mapped.color,
            font: {
              color: 'rgba(0,0,0,0)',
              size: 11,
              face: 'Inter',
              background: 'rgba(0,0,0,0)',
              strokeWidth: 0
            }
          };
        }
        return { id: edgeId };
    }));

    const otherNodes = nodesDataSet.get().filter(n => n.id !== nodeId && !connectedNodes.includes(n.id as string) && !n.id.toString().startsWith('anchor_'));
    const otherEdges = edgesDataSet.get().filter(e => !connectedEdges.includes(e.id as string) && !e.id.toString().startsWith('tether_'));
    
    const positions = network!.getPositions();
    const originCanvas = network!.DOMtoCanvas(clickDOMPos);
    const waveSpeed = 0.5;

    otherNodes.forEach(n => {
      const pos = positions[n.id];
      if (pos) {
        const dist = Math.sqrt(Math.pow(pos.x - originCanvas.x, 2) + Math.pow(pos.y - originCanvas.y, 2));
        const delay = dist * waveSpeed;
        
        setTimeout(() => {
            if (selectedNodeId === nodeId.toString()) {
              nodesDataSet.update({
                id: n.id,
                color: { background: 'rgba(40,45,50,0.5)', border: 'rgba(40,45,50,0.8)' },
                font: { color: 'rgba(0,0,0,0)' }
              });
            }
        }, delay);
      }
    });

    otherEdges.forEach(e => {
      const fromPos = positions[e.from as string];
      const toPos = positions[e.to as string];
      if (fromPos && toPos) {
        const midX = (fromPos.x + toPos.x) / 2;
        const midY = (fromPos.y + toPos.y) / 2;
        const dist = Math.sqrt(Math.pow(midX - originCanvas.x, 2) + Math.pow(midY - originCanvas.y, 2));
        const delay = dist * waveSpeed;
        
        setTimeout(() => {
          if (selectedNodeId === nodeId.toString()) {
            edgesDataSet.update({
              id: e.id,
              color: { color: 'rgba(40,45,50,0.2)' },
              font: { size: 0 }
            });
          }
        }, delay);
      }
    });
  };

  const highlightEdge = (edgeId: string, fromId: string, toId: string, clickDOMPos: {x: number, y: number}) => {
    // 1. Podświetl wybraną krawędź i TYLKO 2 połączone węzły
    nodesDataSet.update(nodesDataSet.get().filter(n => n.id === fromId || n.id === toId).map(n => {
      const dn = sourceNodes.find(src => src.id === n.id);
      const mapped = mapNode(dn!);
      return { id: n.id, color: mapped.color, font: mapped.font };
    }));

    const dl = sourceLinks.find(src => (src.id || `${src.from}-${src.to}-${src.type}`) === edgeId);
    if (dl) {
      edgesDataSet.update({
        id: edgeId,
        width: 3.5,
        font: {
          color: 'rgba(0,0,0,0)',
          size: 12,
          face: 'Inter',
          background: 'rgba(0,0,0,0)',
          strokeWidth: 0
        }
      });
    }

    // 2. Wygaś pozostałe węzły i krawędzie
    const otherNodes = nodesDataSet.get().filter(n => n.id !== fromId && n.id !== toId && !n.id.toString().startsWith('anchor_'));
    const otherEdges = edgesDataSet.get().filter(e => e.id !== edgeId && !e.id.toString().startsWith('tether_'));

    const positions = network!.getPositions();
    const originCanvas = network!.DOMtoCanvas(clickDOMPos);
    const waveSpeed = 0.5;

    otherNodes.forEach(n => {
      const pos = positions[n.id];
      if (pos) {
        const dist = Math.sqrt(Math.pow(pos.x - originCanvas.x, 2) + Math.pow(pos.y - originCanvas.y, 2));
        const delay = dist * waveSpeed;
        
        setTimeout(() => {
          if (selectedEdgeId === edgeId) {
            nodesDataSet.update({
              id: n.id,
              color: { background: 'rgba(40,45,50,0.5)', border: 'rgba(40,45,50,0.8)' },
              font: { color: 'rgba(0,0,0,0)' }
            });
          }
        }, delay);
      }
    });

    otherEdges.forEach(e => {
      const fromPos = positions[e.from as string];
      const toPos = positions[e.to as string];
      if (fromPos && toPos) {
        const midX = (fromPos.x + toPos.x) / 2;
        const midY = (fromPos.y + toPos.y) / 2;
        const dist = Math.sqrt(Math.pow(midX - originCanvas.x, 2) + Math.pow(midY - originCanvas.y, 2));
        const delay = dist * waveSpeed;
        
        setTimeout(() => {
          if (selectedEdgeId === edgeId) {
            edgesDataSet.update({
              id: e.id,
              color: { color: 'rgba(40,45,50,0.15)' },
              font: { size: 0 }
            });
          }
        }, delay);
      }
    });
  };

  const resetHighlight = () => {
    nodesDataSet.update(sourceNodes.map(dn => {
      const mapped = mapNode(dn);
      return { id: mapped.id, hidden: false, label: mapped.label, color: mapped.color, font: mapped.font, shadow: mapped.shadow };
    }));
    edgesDataSet.update(sourceLinks.map(dl => {
      const mapped = mapEdge(dl);
      return { id: mapped.id, hidden: false, color: mapped.color, font: mapped.font, width: mapped.width, shadow: mapped.shadow };
    }));
  };

  clearSelection = () => {
    selectedNodeId = null;
    selectedEdgeId = null;
    constellationController.collapseImmediate();
    resetHighlight();
    setContextBar(null);
    document.getElementById('details-bar')?.classList.add('hidden');
    document.getElementById('side-panel')?.classList.add('hidden');
  };

  const renderRelationInPanel = (dl: DomainLink, fromNode: DomainNode, toNode: DomainNode) => {
    document.getElementById('satellite-card-view')?.classList.add('hidden');
    document.getElementById('standard-card-view')?.classList.remove('hidden');
    document.getElementById('btn-sat-back')?.classList.add('hidden');
    document.getElementById('sat-tag-badge')?.classList.add('hidden');
    document.getElementById('cross-scale-nav')?.classList.add('hidden');
    setContextBar(null);
    const navCont = document.getElementById('relation-nodes-nav');
    if (navCont) {
      navCont.classList.remove('hidden');
      document.getElementById('from-node-title')!.textContent = fromNode.title;
      document.getElementById('to-node-title')!.textContent = toNode.title;

      const btnFrom = document.getElementById('btn-from-node');
      const btnTo = document.getElementById('btn-to-node');

      if (btnFrom) {
        btnFrom.onclick = (e) => {
          e.stopPropagation();
          selectedNodeId = fromNode.id;
          selectedEdgeId = null;
          highlightNode(fromNode.id, { x: window.innerWidth / 2, y: window.innerHeight / 2 });
          showNodeInPanel(fromNode);
        };
      }
      if (btnTo) {
        btnTo.onclick = (e) => {
          e.stopPropagation();
          selectedNodeId = toNode.id;
          selectedEdgeId = null;
          highlightNode(toNode.id, { x: window.innerWidth / 2, y: window.innerHeight / 2 });
          showNodeInPanel(toNode);
        };
      }
    }

    const symbol = dl.direction === 'both' ? '⇄' : '➔';
    document.getElementById('node-title')!.textContent = `${fromNode.title} ${symbol} ${toNode.title}`;
    document.getElementById('node-desc')!.textContent = `${dl.label}: ${dl.description}`;
    document.getElementById('node-psych')!.textContent = dl.psychology;
    document.getElementById('node-phil')!.textContent = dl.philosophy;
    document.getElementById('node-sci')!.textContent = dl.science;
    document.getElementById('node-lifehack')!.textContent = dl.lifehack;
  };

  let currentRenderedBoxes: any[] = [];

  network.on("click", (params: any) => {
    // Check custom outward satellite label hitboxes first
    if (params.pointer && params.pointer.canvas && constellationController.getState()) {
      const hitSatId = constellationController.hitTestSatelliteLabel(params.pointer.canvas.x, params.pointer.canvas.y);
      if (hitSatId) {
        const sat = constellationController.getSatelliteById(hitSatId);
        const parentNode = sat ? sourceNodes.find((n) => n.id === sat.parentId) : undefined;
        if (sat && parentNode) {
          constellationController.selectSatellite(sat.id);
          showSatelliteInPanel(sat, parentNode);
        }
        return;
      }
    }

    if (params.pointer && params.pointer.canvas && currentRenderedBoxes.length > 0) {
      const cPos = params.pointer.canvas;
      const clickedBox = currentRenderedBoxes.find((box: any) => {
        const dx = cPos.x - box.x;
        const dy = cPos.y - box.y;
        const lx = dx * Math.cos(-box.angle) - dy * Math.sin(-box.angle);
        const ly = dx * Math.sin(-box.angle) + dy * Math.cos(-box.angle);
        return Math.abs(lx) <= box.width / 2 + 5 && Math.abs(ly) <= box.height / 2 + 5;
      });

      if (clickedBox) {
        params.edges = [clickedBox.edgeId];
        params.nodes = [];
      }
    }

    if (params.nodes.length > 0) {
      const nodeId = params.nodes[0].toString();

      // Handle clicking on a blooming radial satellite node
      if (constellationController.isSatelliteNode(nodeId)) {
        const sat = constellationController.getSatelliteById(nodeId);
        const parentNode = sat ? sourceNodes.find((n) => n.id === sat.parentId) : undefined;
        if (sat && parentNode) {
          constellationController.selectSatellite(sat.id);
          showSatelliteInPanel(sat, parentNode);
        }
        return;
      }

      if (selectedNodeId === nodeId) {
        clearSelection?.();
        return;
      }

      const nodeData = sourceNodes.find(n => n.id === nodeId);
      if (nodeData) {
        selectedNodeId = nodeId;
        selectedEdgeId = null;

        const ripple = document.createElement('div');
        ripple.className = 'ripple';
        ripple.style.left = `${params.pointer.DOM.x}px`;
        ripple.style.top = `${params.pointer.DOM.y}px`;
        document.querySelector('.network-wrapper')!.appendChild(ripple);
        setTimeout(() => ripple.remove(), 1200);

        if (mode === 'MIKRO' && constellationController.hasConstellation(nodeId)) {
          activateNodeConstellation(nodeData);
        } else {
          activateNodeRelations(nodeData, params.pointer.DOM);
        }
      }
    } else if (params.edges.length > 0) {
      const edgeId = params.edges[0].toString();
      if (edgeId.startsWith('satedge_')) {
        const satId = edgeId.replace('satedge_', '');
        const sat = constellationController.getSatelliteById(satId);
        const parentNode = sat ? sourceNodes.find((n) => n.id === sat.parentId) : undefined;
        if (sat && parentNode) {
          constellationController.selectSatellite(sat.id);
          showSatelliteInPanel(sat, parentNode);
        }
        return;
      }

      if (selectedEdgeId === edgeId) {
        clearSelection?.();
        return;
      }

      const dl = sourceLinks.find(src => (src.id || `${src.from}-${src.to}-${src.type}`) === edgeId);
      if (dl) {
        const fromNode = sourceNodes.find(n => n.id === dl.from);
        const toNode = sourceNodes.find(n => n.id === dl.to);

        if (fromNode && toNode) {
          constellationController.collapseImmediate();
          resetHighlight();
          selectedEdgeId = edgeId;
          selectedNodeId = null;

          const ripple = document.createElement('div');
          ripple.className = 'ripple';
          ripple.style.left = `${params.pointer.DOM.x}px`;
          ripple.style.top = `${params.pointer.DOM.y}px`;
          document.querySelector('.network-wrapper')!.appendChild(ripple);
          setTimeout(() => ripple.remove(), 1200);

          highlightEdge(edgeId, dl.from, dl.to, params.pointer.DOM);
          renderRelationInPanel(dl, fromNode, toNode);

          document.getElementById('details-bar')!.classList.remove('hidden');
          document.getElementById('side-panel')!.classList.add('hidden');
        }
      }
    } else {
      clearSelection?.();
    }
  });

  network.on("hoverEdge", (params: any) => {
    const edgeId = params.edge;
    if (!selectedNodeId && !selectedEdgeId) {
      edgesDataSet.update({
        id: edgeId,
        width: 2.5,
        font: {
          color: 'rgba(0,0,0,0)',
          size: 11,
          face: 'Inter',
          background: 'rgba(0,0,0,0)',
          strokeWidth: 0
        }
      });
    }
  });

  network.on("blurEdge", (params: any) => {
    const edgeId = params.edge;
    if (!selectedNodeId && !selectedEdgeId) {
      const dl = sourceLinks.find(src => (src.id || `${src.from}-${src.to}-${src.type}`) === edgeId);
      if (dl) {
        const mapped = mapEdge(dl);
        edgesDataSet.update({
          id: edgeId,
          width: mapped.width,
          font: { size: 0 }
        });
      }
    }
  });

  network.on("beforeDrawing", (ctx: any) => {
    constellationController.drawOverlay(ctx);

    if (mode === 'MAKRO') {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(0, 0, isMobile ? 250 : 370, 280, 0, 0, Math.PI * 2);
      ctx.lineWidth = 1;
      ctx.setLineDash([6, 10]);
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.14)';
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }
  });

  network.on("afterDrawing", (ctx: any) => {
    if (!network) return;
    const positions = network.getPositions();
    const edges = edgesDataSet.get();

    const activeEdges = edges.filter((edge: any) => 
      edge.font && typeof edge.font === 'object' && edge.font.size && edge.font.size > 0 && edge.label
    );

    if (activeEdges.length === 0) {
      currentRenderedBoxes = [];
      constellationController.drawSatelliteLabels(ctx);
      return;
    }

    const pairGroups: { [key: string]: any[] } = {};
    activeEdges.forEach((edge: any) => {
      const pairKey = [edge.from, edge.to].sort().join(':::');
      if (!pairGroups[pairKey]) pairGroups[pairKey] = [];
      pairGroups[pairKey].push(edge);
    });

    interface LabelBox {
      edgeId: string;
      subHeader: string;
      label: string;
      x: number;
      y: number;
      width: number;
      height: number;
      effW: number;
      effH: number;
      angle: number;
      fontSize: number;
      subFontSize: number;
      fontFace: string;
      borderColor: string;
      borderDashes: number[];
      textColor: string;
      subTextColor: string;
      glowColor?: string;
    }

    const boxes: LabelBox[] = [];
    const staggeredFractions = [0.48, 0.32, 0.62, 0.38, 0.68, 0.52, 0.28, 0.58];

    for (const key in pairGroups) {
      const group = pairGroups[key];
      const groupCount = group.length;

      group.forEach((edge: any, groupIdx: number) => {
        const fromPos = positions[edge.from];
        const toPos = positions[edge.to];
        if (!fromPos || !toPos) return;

        const dx = toPos.x - fromPos.x;
        const dy = toPos.y - fromPos.y;
        const len = Math.sqrt(dx * dx + dy * dy) || 1;

        const edgeGlobalIdx = activeEdges.findIndex((e: any) => e.id === edge.id);

        // Inteligentny podział ułamkowy kaskady wzdłuż krawędzi
        let fraction = staggeredFractions[(edgeGlobalIdx >= 0 ? edgeGlobalIdx : groupIdx) % staggeredFractions.length];
        if (groupCount > 1) {
          fraction = 0.32 + (groupIdx / Math.max(1, groupCount - 1)) * 0.36;
          if (edge.from > edge.to) {
            fraction = 1 - fraction;
          }
        }

        // CurvedCW offset (roundness 0.08 dla przylegania do łuku)
        const roundness = 0.08;
        const curveOffsetX = roundness * dy;
        const curveOffsetY = -roundness * dx;

        // Normal unit vector dla przylegania do linii
        const outerNx = dy / len;
        const outerNy = -dx / len;
        const tightNormalOffset = 8;

        let x = fromPos.x + dx * fraction + curveOffsetX + outerNx * tightNormalOffset;
        let y = fromPos.y + dy * fraction + curveOffsetY + outerNy * tightNormalOffset;

        // Node Exclusion Zone: co najmniej 54px od środka węzłów
        const minNodeDist = 54;
        const dFrom = Math.sqrt((x - fromPos.x) ** 2 + (y - fromPos.y) ** 2);
        if (dFrom < minNodeDist && dFrom > 0) {
          x = fromPos.x + ((x - fromPos.x) / dFrom) * minNodeDist;
          y = fromPos.y + ((y - fromPos.y) / dFrom) * minNodeDist;
        }
        const dTo = Math.sqrt((x - toPos.x) ** 2 + (y - toPos.y) ** 2);
        if (dTo < minNodeDist && dTo > 0) {
          x = toPos.x + ((x - toPos.x) / dTo) * minNodeDist;
          y = toPos.y + ((y - toPos.y) / dTo) * minNodeDist;
        }

        // Całkowicie poziome etykiety (0 stopni) dla 100% czytelności
        const angle = 0;

        let subHeader = '';
        let borderColor = 'rgba(255, 255, 255, 0.35)';
        let borderDashes: number[] = [];
        let textColor = '#f8fafc';
        let subTextColor = 'rgba(255, 255, 255, 0.55)';
        let glowColor: string | undefined = undefined;

        const dl = sourceLinks.find(src => (src.id || `${src.from}-${src.to}-${src.type}`) === edge.id);
        if (dl) {
          const fromNode = sourceNodes.find(n => n.id === dl.from);
          const toNode = sourceNodes.find(n => n.id === dl.to);
          if (fromNode && toNode) {
            const arrowSymbol = dl.direction === 'both' ? '⇄' : '➔';
            subHeader = `${fromNode.title} ${arrowSymbol} ${toNode.title}`;
          }

          if (dl.type === 'override') {
            borderColor = '#00e5ff';
            textColor = '#80f2ff';
            subTextColor = '#00e5ff';
            glowColor = 'rgba(0, 229, 255, 0.4)';
          } else if (dl.type === 'conflict') {
            borderColor = '#ff003c';
            borderDashes = [4, 3];
            textColor = '#ff6685';
            subTextColor = '#ff003c';
            glowColor = 'rgba(255, 0, 60, 0.4)';
          } else if (dl.type === 'awareness') {
            borderColor = 'rgba(255, 255, 255, 0.7)';
            borderDashes = [4, 3];
            textColor = '#ffffff';
            subTextColor = 'rgba(255, 255, 255, 0.75)';
          } else if (dl.type === 'flow') {
            borderColor = 'rgba(255, 255, 255, 0.35)';
            textColor = '#f8fafc';
            subTextColor = 'rgba(255, 255, 255, 0.55)';
          }
        }

        const subFontSize = 9;
        const fontSize = edge.font.size || 11;
        const fontFace = edge.font.face || 'Inter';

        ctx.save();
        ctx.font = `500 ${subFontSize}px ${fontFace}`;
        const subMetrics = ctx.measureText(subHeader);
        ctx.font = `600 ${fontSize}px ${fontFace}`;
        const mainMetrics = ctx.measureText(edge.label);
        ctx.restore();

        const padX = 10;
        const padY = 6;
        const textSpacing = 3;
        const width = Math.max(subMetrics.width, mainMetrics.width) + padX * 2;
        const height = subFontSize + fontSize + textSpacing + padY * 2;

        const effW = width;
        const effH = height;

        boxes.push({
          edgeId: edge.id,
          subHeader,
          label: edge.label,
          x,
          y,
          width,
          height,
          effW,
          effH,
          angle,
          fontSize,
          subFontSize,
          fontFace,
          borderColor,
          borderDashes,
          textColor,
          subTextColor,
          glowColor
        });
      });
    }

    // 2D AABB Relaxation Pass dla niezasłaniających się poziomych etykiet
    const iterations = 16;
    const paddingMargin = 8;

    for (let iter = 0; iter < iterations; iter++) {
      for (let i = 0; i < boxes.length; i++) {
        for (let j = i + 1; j < boxes.length; j++) {
          const b1 = boxes[i];
          const b2 = boxes[j];

          const dx = b2.x - b1.x;
          const dy = b2.y - b1.y;

          const minDx = (b1.effW + b2.effW) / 2 + paddingMargin;
          const minDy = (b1.effH + b2.effH) / 2 + paddingMargin;

          const overlapX = minDx - Math.abs(dx);
          const overlapY = minDy - Math.abs(dy);

          if (overlapX > 0 && overlapY > 0) {
            if (overlapX < overlapY) {
              const pushX = (overlapX / 2) * (dx >= 0 ? 1 : -1);
              b1.x -= pushX;
              b2.x += pushX;
            } else {
              const pushY = (overlapY / 2) * (dy >= 0 ? 1 : -1);
              b1.y -= pushY;
              b2.y += pushY;
            }
          }
        }
      }
    }

    boxes.forEach(box => {
      ctx.save();
      ctx.translate(box.x, box.y);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const rx = -box.width / 2;
      const ry = -box.height / 2;
      const r = 8;
      const padY = 6;
      const textSpacing = 3;

      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(rx, ry, box.width, box.height, r);
      } else {
        ctx.rect(rx, ry, box.width, box.height);
      }
      ctx.fillStyle = 'rgba(15, 18, 24, 0.96)';
      ctx.fill();

      ctx.lineWidth = 1.5;
      ctx.strokeStyle = box.borderColor;
      if (box.borderDashes.length > 0) {
        ctx.setLineDash(box.borderDashes);
      } else {
        ctx.setLineDash([]);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      if (box.glowColor) {
        ctx.shadowColor = box.glowColor;
        ctx.shadowBlur = 8;
      }

      // Górny wiersz: Podnagłówek (Źródło ➔ Cel)
      const topY = ry + padY + box.subFontSize / 2;
      if (box.subHeader) {
        ctx.font = `500 ${box.subFontSize}px ${box.fontFace}`;
        ctx.fillStyle = box.subTextColor;
        ctx.fillText(box.subHeader, 0, topY);
      }

      // Dolny wiersz: Główny opis relacji
      const bottomY = topY + box.subFontSize / 2 + textSpacing + box.fontSize / 2;
      ctx.font = `600 ${box.fontSize}px ${box.fontFace}`;
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#0f1218';
      ctx.strokeText(box.label, 0, bottomY);
      ctx.fillStyle = box.textColor;
      ctx.fillText(box.label, 0, bottomY);

      ctx.restore();
    });

    currentRenderedBoxes = boxes;
    constellationController.drawSatelliteLabels(ctx);
  });

  selectCurrentNodeFn = (nodeId: string, openPanel: boolean = false) => {
    const nodeData = sourceNodes.find((n) => n.id === nodeId);
    if (!nodeData) return;
    selectedNodeId = nodeId;
    selectedEdgeId = null;

    if (mode === 'MIKRO' && constellationController.hasConstellation(nodeId)) {
      activateNodeConstellation(nodeData);
    } else {
      activateNodeRelations(nodeData, { x: window.innerWidth / 2, y: window.innerHeight / 2 });
    }

    if (openPanel) {
      document.getElementById('side-panel')?.classList.remove('hidden');
      document.getElementById('details-bar')?.classList.add('hidden');
      createIcons({ icons });
    }
  };

  jumpToNodeFn = (targetMode: 'MIKRO' | 'MAKRO', nodeId: string) => {
    if (currentMode !== targetMode) {
      const targetTab = document.querySelector(`[data-tab="${targetMode.toLowerCase()}"]`) as HTMLElement | null;
      document.querySelectorAll('.tab-btn').forEach((btn) => btn.classList.remove('active'));
      targetTab?.classList.add('active');
      currentMode = targetMode;
      renderNetwork(currentMode);
    }

    window.setTimeout(() => {
      if (!network) return;
      const willBloomConstellation = targetMode === 'MIKRO' && constellationController.hasConstellation(nodeId);
      if (!willBloomConstellation) {
        try {
          network.focus(nodeId, { scale: 1.0, animation: { duration: 420, easingFunction: 'easeOutQuad' } });
        } catch {}
      }
      selectCurrentNodeFn?.(nodeId, true);
    }, 260);
  };
}

document.getElementById('details-bar')!.addEventListener('click', () => {
  document.getElementById('side-panel')!.classList.remove('hidden');
  document.getElementById('details-bar')!.classList.add('hidden');
  createIcons({ icons });
});

const hideSidePanel = () => {
  document.getElementById('side-panel')!.classList.add('hidden');
  const ctxVisible = !document.getElementById('node-context-bar')?.classList.contains('hidden');
  if (!ctxVisible && document.getElementById('node-title')!.textContent !== "") {
    document.getElementById('details-bar')!.classList.remove('hidden');
  }
};

document.getElementById('close-panel')?.addEventListener('click', hideSidePanel);
document.getElementById('close-panel-left')?.addEventListener('click', hideSidePanel);

document.querySelector('[data-tab="mikro"]')!.addEventListener('click', (e) => {
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  (e.target as HTMLElement).classList.add('active');
  currentMode = 'MIKRO';
  renderNetwork(currentMode);
});

document.querySelector('[data-tab="makro"]')!.addEventListener('click', (e) => {
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  (e.target as HTMLElement).classList.add('active');
  currentMode = 'MAKRO';
  renderNetwork(currentMode);
});

const sysLog = document.getElementById('system-log');
const logToggle = document.getElementById('log-toggle');
if (sysLog && logToggle) {
  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let initialLeft = 0;
  let initialTop = 0;
  let totalMoved = 0;

  logToggle.addEventListener('pointerdown', (e: PointerEvent) => {
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    totalMoved = 0;

    const rect = sysLog.getBoundingClientRect();
    initialLeft = rect.left;
    initialTop = rect.top;

    sysLog.style.left = `${initialLeft}px`;
    sysLog.style.top = `${initialTop}px`;
    sysLog.style.right = 'auto';
    sysLog.style.bottom = 'auto';
    sysLog.classList.add('is-dragging');

    try {
      logToggle.setPointerCapture(e.pointerId);
    } catch {}
    e.preventDefault();
  });

  logToggle.addEventListener('pointermove', (e: PointerEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    totalMoved = Math.sqrt(dx * dx + dy * dy);

    let newLeft = initialLeft + dx;
    let newTop = initialTop + dy;

    const maxLeft = window.innerWidth - sysLog.offsetWidth - 10;
    const maxTop = window.innerHeight - sysLog.offsetHeight - 10;
    if (newLeft < 10) newLeft = 10;
    if (newTop < 10) newTop = 10;
    if (newLeft > maxLeft) newLeft = Math.max(10, maxLeft);
    if (newTop > maxTop) newTop = Math.max(10, maxTop);

    sysLog.style.left = `${newLeft}px`;
    sysLog.style.top = `${newTop}px`;
    e.preventDefault();
  });

  const stopDrag = (e: PointerEvent) => {
    if (!isDragging) return;
    isDragging = false;
    sysLog.classList.remove('is-dragging');
    try {
      logToggle.releasePointerCapture(e.pointerId);
    } catch {}

    if (totalMoved < 5) {
      const chevron = document.getElementById('log-chevron');
      const isCollapsed = sysLog.classList.toggle('collapsed');
      if (chevron) {
        chevron.setAttribute('data-lucide', isCollapsed ? 'chevron-down' : 'chevron-up');
        createIcons({ icons });
      }
    }
  };

  logToggle.addEventListener('pointerup', stopDrag);
  logToggle.addEventListener('pointercancel', stopDrag);
}


const btnAiTracer = document.getElementById('btn-ai-tracer');
if (btnAiTracer) {
  btnAiTracer.addEventListener('click', () => {
    clearSelection?.();
    aiPanel?.toggle();
  });
}

document.addEventListener('keydown', (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    clearSelection?.();
  }
});

renderNetwork(currentMode);

const handleHashNavigation = () => {
  const raw = window.location.hash.replace(/^#/, '').trim();
  if (!raw) return;
  if (MIKRO_NODES.some((n) => n.id === raw)) {
    jumpToNodeFn?.('MIKRO', raw);
  } else if (MAKRO_NODES.some((n) => n.id === raw)) {
    jumpToNodeFn?.('MAKRO', raw);
  }
};

window.addEventListener('hashchange', handleHashNavigation);
if (window.location.hash) {
  window.setTimeout(handleHashNavigation, 200);
}

checkForOpenRouterAuthCallback().then((authenticated) => {
  if (authenticated && aiPanel) {
    aiPanel.open();
  }
});
