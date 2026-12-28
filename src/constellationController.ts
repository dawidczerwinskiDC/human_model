import type { Network, Node, Edge } from 'vis-network';
import type { DataSet } from 'vis-data';
import { NODE_CONSTELLATIONS, type NodeConstellation, type NodeSatellite } from './satelliteData';

export interface ActiveConstellationState {
  parentId: string;
  constellation: NodeConstellation;
  centerX: number;
  centerY: number;
  orbitRadius: number;
  selectedSatelliteId: string | null;
  progress: number; // 0..1 animation progress
}

interface SatelliteLabelHitbox {
  satId: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export class ConstellationController {
  private network: Network | null = null;
  private nodesDataSet: DataSet<Node> | null = null;
  private edgesDataSet: DataSet<Edge> | null = null;
  private activeState: ActiveConstellationState | null = null;
  private labelHitboxes: SatelliteLabelHitbox[] = [];
  private rafId: number | null = null;
  private isMobile: boolean;

  constructor(isMobile: boolean) {
    this.isMobile = isMobile;
  }

  public attach(network: Network, nodesDataSet: DataSet<Node>, edgesDataSet: DataSet<Edge>) {
    this.collapseImmediate();
    this.network = network;
    this.nodesDataSet = nodesDataSet;
    this.edgesDataSet = edgesDataSet;
  }

  public getState(): ActiveConstellationState | null {
    return this.activeState;
  }

  public hasConstellation(nodeId: string): boolean {
    return Boolean(NODE_CONSTELLATIONS[nodeId]);
  }

  public getSatelliteById(satId: string): NodeSatellite | null {
    for (const c of Object.values(NODE_CONSTELLATIONS)) {
      const found = c.satellites.find((s) => s.id === satId);
      if (found) return found;
    }
    return null;
  }

  public isSatelliteNode(nodeId: string): boolean {
    return nodeId.startsWith('sat_');
  }

  public hitTestSatelliteLabel(canvasX: number, canvasY: number): string | null {
    for (const box of this.labelHitboxes) {
      if (
        canvasX >= box.x - 4 &&
        canvasX <= box.x + box.w + 4 &&
        canvasY >= box.y - 4 &&
        canvasY <= box.y + box.h + 4
      ) {
        return box.satId;
      }
    }
    return null;
  }

  public expand(parentId: string): ActiveConstellationState | null {
    if (!this.network || !this.nodesDataSet || !this.edgesDataSet) return null;
    const constellation = NODE_CONSTELLATIONS[parentId];
    if (!constellation) return null;

    this.collapseImmediate();

    const posMap = this.network.getPositions([parentId]);
    const center = posMap[parentId];
    if (!center) return null;

    const count = constellation.satellites.length;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const compactViewport = vw < 768;

    const orbitRadius = compactViewport
      ? count >= 8
        ? 148
        : count >= 6
          ? 138
          : 128
      : count >= 8
        ? 188
        : count >= 6
          ? 172
          : count === 5
            ? 158
            : 148;

    this.activeState = {
      parentId,
      constellation,
      centerX: center.x,
      centerY: center.y,
      orbitRadius,
      selectedSatelliteId: null,
      progress: 0
    };

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const startProgress = reducedMotion ? 1 : 0.05;
    this.activeState.progress = startProgress;

    const satNodes: Node[] = constellation.satellites.map((sat, idx) => {
      const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / count;
      const x = center.x + Math.cos(angle) * orbitRadius * startProgress;
      const y = center.y + Math.sin(angle) * orbitRadius * startProgress;
      return this.buildSatelliteNode(sat, x, y, false);
    });

    const satEdges: Edge[] = constellation.satellites.map((sat) => ({
      id: `satedge_${sat.id}`,
      from: parentId,
      to: sat.id,
      color: { color: this.hexToRgba(sat.color, 0.5), highlight: sat.color },
      width: 1.5,
      dashes: [4, 4],
      smooth: false,
      physics: false,
      arrows: { to: { enabled: false } }
    }));

    this.nodesDataSet.add(satNodes);
    this.edgesDataSet.add(satEdges);

    const horizontalSpan = orbitRadius * 2 + (compactViewport ? 268 : 320);
    const verticalSpan = orbitRadius * 2 + (compactViewport ? 225 : 275);
    const usableW = Math.max(280, vw - (compactViewport ? 16 : 96));
    const usableH = Math.max(340, vh - (compactViewport ? 160 : 215));
    const targetScale = Math.min(1.0, Math.max(0.48, Math.min(usableW / horizontalSpan, usableH / verticalSpan)));

    // Push constellation slightly downward from center so top header clears Node Context Bar cleanly
    const verticalOffset = compactViewport ? -6 : -26;
    try {
      this.network.moveTo({
        position: { x: center.x, y: center.y + verticalOffset },
        scale: targetScale,
        animation: { duration: reducedMotion ? 0 : 420, easingFunction: 'easeOutQuart' }
      });
    } catch {}

    if (!reducedMotion) {
      this.animateBloom(260);
    } else {
      this.network.redraw();
    }

    return this.activeState;
  }

  public selectSatellite(satId: string | null) {
    if (!this.activeState || !this.nodesDataSet || !this.edgesDataSet) return;
    this.activeState.selectedSatelliteId = satId;

    const { constellation, centerX, centerY, orbitRadius } = this.activeState;
    const count = constellation.satellites.length;

    const nodeUpdates: Node[] = constellation.satellites.map((sat, idx) => {
      const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / count;
      const x = centerX + Math.cos(angle) * orbitRadius;
      const y = centerY + Math.sin(angle) * orbitRadius;
      const isSelected = sat.id === satId;
      return this.buildSatelliteNode(sat, x, y, isSelected);
    });

    const edgeUpdates: Edge[] = constellation.satellites.map((sat) => {
      const isSelected = sat.id === satId;
      return {
        id: `satedge_${sat.id}`,
        color: { color: isSelected ? sat.color : this.hexToRgba(sat.color, 0.3) },
        width: isSelected ? 3 : 1.35,
        dashes: isSelected ? false : [4, 4]
      };
    });

    this.nodesDataSet.update(nodeUpdates);
    this.edgesDataSet.update(edgeUpdates);
    this.network?.redraw();
  }

  public collapseImmediate() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    if (this.activeState && this.nodesDataSet && this.edgesDataSet) {
      const satIds = this.activeState.constellation.satellites.map((s) => s.id);
      const edgeIds = satIds.map((id) => `satedge_${id}`);
      try {
        this.edgesDataSet.remove(edgeIds);
        this.nodesDataSet.remove(satIds);
      } catch {}
    }

    this.activeState = null;
    this.labelHitboxes = [];
  }

  public drawOverlay(ctx: CanvasRenderingContext2D) {
    if (!this.activeState) return;
    const { centerX, centerY, orbitRadius, constellation, progress } = this.activeState;
    const r = orbitRadius * progress;
    if (r < 8) return;

    ctx.save();

    // Rich dark scrim disk isolates the radial constellation from background ghost nodes
    const scrimOuter = r + 210;
    const scrimGrad = ctx.createRadialGradient(centerX, centerY, r * 0.2, centerX, centerY, scrimOuter);
    scrimGrad.addColorStop(0, `rgba(11, 14, 21, ${(0.95 * progress).toFixed(3)})`);
    scrimGrad.addColorStop(0.66, `rgba(11, 14, 21, ${(0.9 * progress).toFixed(3)})`);
    scrimGrad.addColorStop(1, 'rgba(11, 14, 21, 0)');
    ctx.beginPath();
    ctx.arc(centerX, centerY, scrimOuter, 0, Math.PI * 2);
    ctx.fillStyle = scrimGrad;
    ctx.fill();

    // Subtle colored atmospheric glow inside the orbit
    const glowGrad = ctx.createRadialGradient(centerX, centerY, 20, centerX, centerY, r + 32);
    glowGrad.addColorStop(0, this.hexToRgba(constellation.orbitColor, 0.14 * progress));
    glowGrad.addColorStop(0.75, this.hexToRgba(constellation.orbitColor, 0.04 * progress));
    glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.beginPath();
    ctx.arc(centerX, centerY, r + 32, 0, Math.PI * 2);
    ctx.fillStyle = glowGrad;
    ctx.fill();

    // Crisp outer orbital ring
    ctx.beginPath();
    ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
    ctx.setLineDash([5, 7]);
    ctx.lineWidth = 1.25;
    ctx.strokeStyle = this.hexToRgba(constellation.orbitColor, 0.44 * progress);
    ctx.stroke();
    ctx.setLineDash([]);

    // Inner structural halo
    ctx.beginPath();
    ctx.arc(centerX, centerY, r * 0.48, 0, Math.PI * 2);
    ctx.lineWidth = 0.75;
    ctx.strokeStyle = `rgba(255, 255, 255, ${(0.08 * progress).toFixed(3)})`;
    ctx.stroke();

    ctx.restore();
  }

  public drawSatelliteLabels(ctx: CanvasRenderingContext2D) {
    this.labelHitboxes = [];
    if (!this.activeState) return;
    const { centerX, centerY, orbitRadius, constellation, progress, selectedSatelliteId } = this.activeState;
    if (progress < 0.45) return;

    const alpha = Math.min(1, (progress - 0.45) / 0.55);
    const count = constellation.satellites.length;
    const r = orbitRadius * progress;

    ctx.save();

    // Sleek rounded center-hub pill badge positioned cleanly below the hub ring glow (no rectangular cutout)
    const compactViewport = window.innerWidth < 768;
    const hubTitleMap: Record<string, string> = {
      m1: 'Jaźń / Obserwator',
      m2: 'Wola wykonawcza',
      m3: 'Myśli',
      m4: 'Uczucia',
      m5: 'Impulsy',
      m6: 'Zachowania',
      m7: 'Wrażenia z ciała',
      m8: 'Przekonania',
      m9: 'Czynniki zewnętrzne',
      m10: 'Język i Dialog',
      m11: 'Biochemia',
      m12: 'Uwaga i Istotność',
      m13: 'Rezonans'
    };
    const hubLabel = hubTitleMap[constellation.parentId] || constellation.title;
    const hubFontSize = compactViewport ? 14 : 12;
    ctx.font = `600 ${hubFontSize}px Inter, sans-serif`;
    const hubTextW = ctx.measureText(hubLabel).width;
    const hubPadX = compactViewport ? 12 : 10;
    const hubPadY = compactViewport ? 6 : 5;
    const hubW = hubTextW + hubPadX * 2;
    const hubH = hubFontSize + hubPadY * 2;
    const hubX = centerX - hubW / 2;
    const hubY = centerY + (constellation.parentId === 'm1' ? 44 : 36);

    ctx.globalAlpha = alpha;
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(hubX, hubY, hubW, hubH, 8);
    } else {
      ctx.rect(hubX, hubY, hubW, hubH);
    }
    ctx.fillStyle = 'rgba(11, 15, 24, 0.94)';
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = this.hexToRgba(constellation.orbitColor, 0.55);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(hubLabel, centerX, hubY + hubH / 2 + 0.5);

    const headerFont = compactViewport ? 15.5 : 12.5;
    const subFont = compactViewport ? 13 : 10.5;
    const headerY = centerY - r - (compactViewport ? 104 : 90);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `600 ${headerFont}px Inter, sans-serif`;
    ctx.fillStyle = this.hexToRgba(constellation.orbitColor, 0.96 * alpha);
    ctx.fillText(constellation.title.toUpperCase(), centerX, headerY);

    ctx.font = `400 ${subFont}px Inter, sans-serif`;
    ctx.fillStyle = `rgba(203, 213, 225, ${(0.82 * alpha).toFixed(3)})`;
    ctx.fillText(constellation.subtitle, centerX, headerY + (compactViewport ? 20 : 16));

    // Draw every satellite label RADIAL-OUTWARD so zero text ever overlaps dashed spokes
    constentialLabelDraw: {
      const fontSize = compactViewport ? 15 : 12;
      const padX = compactViewport ? 11 : 9;
      const padY = compactViewport ? 6 : 5;
      const boxH = fontSize + padY * 2;

      constellation.satellites.forEach((sat, idx) => {
        const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / count;
        const cosA = Math.cos(angle);
        const sinA = Math.sin(angle);
        const sx = centerX + cosA * r;
        const sy = centerY + sinA * r;
        const isSelected = sat.id === selectedSatelliteId;
        const dotR = isSelected ? 21 : 16;

        ctx.font = `${isSelected ? 600 : 500} ${fontSize}px Inter, sans-serif`;
        const textW = ctx.measureText(sat.label).width;
        const boxW = textW + padX * 2;

        let bx: number;
        let by: number;

        if (sinA < -0.78) {
          // Top pole: place cleanly above the dot
          bx = sx - boxW / 2;
          by = sy - dotR - boxH - 8;
        } else if (sinA > 0.78) {
          // Bottom pole: place cleanly below the dot
          bx = sx - boxW / 2;
          by = sy + dotR + 8;
        } else if (cosA >= 0) {
          // Right hemisphere: place outward to the right
          bx = sx + dotR + 10;
          by = sy - boxH / 2;
        } else {
          // Left hemisphere: place outward to the left
          bx = sx - dotR - 10 - boxW;
          by = sy - boxH / 2;
        }

        this.labelHitboxes.push({ satId: sat.id, x: bx, y: by, w: boxW, h: boxH });

        ctx.globalAlpha = alpha;
        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(bx, by, boxW, boxH, 7);
        } else {
          ctx.rect(bx, by, boxW, boxH);
        }
        ctx.fillStyle = isSelected ? this.hexToRgba(sat.color, 0.24) : 'rgba(13, 18, 28, 0.94)';
        ctx.fill();

        ctx.lineWidth = isSelected ? 1.5 : 1;
        ctx.strokeStyle = isSelected ? sat.color : this.hexToRgba(sat.color, 0.48);
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = isSelected ? '#ffffff' : '#e2e8f0';
        ctx.fillText(sat.label, bx + boxW / 2, by + boxH / 2 + 0.5);
      });
      break constentialLabelDraw;
    }

    ctx.restore();
  }

  private animateBloom(durationMs: number) {
    const startTime = performance.now();

    const tick = (now: number) => {
      if (!this.activeState || !this.nodesDataSet) return;
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      this.activeState.progress = eased;

      const { centerX, centerY, orbitRadius, constellation } = this.activeState;
      const count = constellation.satellites.length;

      const updates: Node[] = constellation.satellites.map((sat, idx) => {
        const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / count;
        return {
          id: sat.id,
          x: centerX + Math.cos(angle) * orbitRadius * eased,
          y: centerY + Math.sin(angle) * orbitRadius * eased
        };
      });

      this.nodesDataSet.update(updates);
      this.network?.redraw();

      if (t < 1) {
        this.rafId = requestAnimationFrame(tick);
      } else {
        this.rafId = null;
      }
    };

    this.rafId = requestAnimationFrame(tick);
  }

  private buildSatelliteNode(sat: NodeSatellite, x: number, y: number, isSelected: boolean): Node {
    // Opaque canvas-matched dark fill prevents dashed spokes from bleeding inside node circles
    const opaqueFill = isSelected ? sat.color : this.blendWithDark(sat.color, 0.2);
    return {
      id: sat.id,
      label: '',
      shape: 'dot',
      size: isSelected ? 21 : 16,
      x,
      y,
      physics: false,
      borderWidth: isSelected ? 3 : 2,
      color: {
        border: isSelected ? '#ffffff' : sat.color,
        background: opaqueFill,
        highlight: { border: '#ffffff', background: sat.color }
      },
      font: { size: 0, color: 'rgba(0,0,0,0)' },
      shadow: this.isMobile
        ? false
        : {
            enabled: true,
            color: sat.color,
            size: isSelected ? 22 : 10,
            x: 0,
            y: 0
          }
    };
  }

  private blendWithDark(hex: string, ratio: number): string {
    const clean = hex.replace('#', '');
    if (clean.length !== 6) return '#121826';
    const baseR = 14, baseG = 18, baseB = 26;
    const r = Math.round(baseR + (parseInt(clean.slice(0, 2), 16) - baseR) * ratio);
    const g = Math.round(baseG + (parseInt(clean.slice(2, 4), 16) - baseG) * ratio);
    const b = Math.round(baseB + (parseInt(clean.slice(4, 6), 16) - baseB) * ratio);
    return `rgb(${r}, ${g}, ${b})`;
  }

  private hexToRgba(hex: string, alpha: number): string {
    const clean = hex.replace('#', '');
    if (clean.length !== 6) return `rgba(255, 255, 255, ${alpha})`;
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
}
