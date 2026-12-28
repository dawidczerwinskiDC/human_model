#!/usr/bin/env node
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';

// Allow Node native ESM to resolve extensionless relative TS imports (e.g. './data' -> './data.ts')
registerHooks({
  resolve(specifier, context, nextResolve) {
    try {
      return nextResolve(specifier, context);
    } catch (err) {
      if (specifier.startsWith('.') && !specifier.endsWith('.ts') && !specifier.endsWith('.js')) {
        return nextResolve(`${specifier}.ts`, context);
      }
      throw err;
    }
  }
});

const { MIKRO_NODES, MIKRO_LINKS, MAKRO_NODES, MAKRO_LINKS } = await import('../src/data.ts');
const {
  findShortestPath,
  detectFeedbackCycles,
  expandPathToValidGraphEdges
} = await import('../src/graphPathfinder.ts');

let passed = 0;
function test(name, fn) {
  try {
    fn();
    passed++;
    console.log(`  ✓ ${name}`);
  } catch (err) {
    console.error(`  ✗ ${name}\n    ${err.message}`);
    process.exitCode = 1;
  }
}

console.log('Running Human Model Pathfinder & Graph Topology Regression Suite (8 scenarios):\n');

test('1. Directed BFS finds valid causal chain m1 -> m2 -> m5', () => {
  const res = findShortestPath('m1', 'm5');
  assert.ok(res, 'Expected path from m1 to m5');
  assert.equal(res.nodes[0], 'm1');
  assert.equal(res.nodes[res.nodes.length - 1], 'm5');
  for (let i = 0; i < res.links.length; i++) {
    const l = res.links[i];
    const u = res.nodes[i];
    const v = res.nodes[i + 1];
    const validForward = l.from === u && l.to === v && l.direction !== 'from';
    const validBoth = l.direction === 'both' && l.from === v && l.to === u;
    assert.ok(validForward || validBoth, `Reversed one-way edge detected: ${u} -> ${v} via ${l.id}`);
  }
});

test('2. Strictly NEVER traverses a one-way causal edge backward', () => {
  const oneWayGraph = [
    {
      id: 'a-b',
      from: 'A',
      to: 'B',
      type: 'flow',
      direction: 'to',
      label: 'A->B',
      description: '',
      psychology: '',
      philosophy: '',
      science: '',
      lifehack: ''
    }
  ];
  assert.ok(findShortestPath('A', 'B', oneWayGraph), 'Forward A->B must succeed');
  assert.equal(findShortestPath('B', 'A', oneWayGraph), null, 'Backward B->A on one-way edge MUST return null');
});

test('3. Bidirectional MAKRO edge (ma5 <-> ma3) traverses cleanly in both directions', () => {
  const fwd = findShortestPath('ma5', 'ma3', MAKRO_LINKS);
  const rev = findShortestPath('ma3', 'ma5', MAKRO_LINKS);
  assert.ok(fwd && fwd.nodes.length === 2, 'ma5 -> ma3 must resolve in 1 hop');
  assert.ok(rev && rev.nodes.length === 2, 'ma3 -> ma5 must resolve in 1 hop (direction: both)');
});

test('4. Pure automatic reactivity NEVER forcibly injects m1 (Jaźń/Obserwator)', () => {
  const exp = expandPathToValidGraphEdges(['m11', 'm7', 'm4', 'm5', 'm6']);
  assert.equal(exp.expandedNodes.includes('m1'), false, `Unexpected forced m1 in ${exp.expandedNodes.join('->')}`);
  assert.equal(exp.disconnectedGaps.length, 0, 'Automatic reactivity sequence must have 0 disconnected gaps');
});

test('5. Explicit reflective Stoic narrative preserves m1 along valid directed edges', () => {
  const exp = expandPathToValidGraphEdges(['m9', 'm12', 'm3', 'm1', 'm2', 'm6']);
  assert.equal(exp.expandedNodes.includes('m1'), true, 'Explicit m1 must be preserved');
  assert.equal(exp.disconnectedGaps.length, 0, 'Reflective sequence must connect along directed edges');
  assert.ok(exp.matchedLinks.length === exp.expandedNodes.length - 1, 'Every adjacent step must map to a valid link');
});

test('6. Feedback cycle detection captures self-reinforcing rumination-affect loop', () => {
  const exp = expandPathToValidGraphEdges(['m3', 'm4', 'm3']);
  assert.ok(exp.detectedCycles.length >= 1, 'Expected at least 1 feedback cycle for m3 -> m4 -> m3');
  assert.deepEqual(exp.detectedCycles[0], ['m3', 'm4', 'm3']);
  assert.deepEqual(detectFeedbackCycles(['m11', 'm7', 'm4', 'm11']), [['m11', 'm7', 'm4', 'm11']]);
});

test('7. Unreachable pair in directed DAG reports cleanly in disconnectedGaps without fabricating reverse edge', () => {
  const dag = [
    {
      id: 'x-y',
      from: 'X',
      to: 'Y',
      type: 'flow',
      direction: 'to',
      label: 'X->Y',
      description: '',
      psychology: '',
      philosophy: '',
      science: '',
      lifehack: ''
    }
  ];
  const exp = expandPathToValidGraphEdges(['Y', 'X'], dag);
  assert.equal(exp.matchedLinks.length, 0, 'Must not match reverse link');
  assert.deepEqual(exp.disconnectedGaps, [{ from: 'Y', to: 'X' }]);
});

test('8. Full MIKRO (13 nodes) and MAKRO (11 nodes incl. ma9 & ma10) connectivity & non-orphan guarantee', () => {
  for (const [name, nodes, links] of [
    ['MIKRO', MIKRO_NODES, MIKRO_LINKS],
    ['MAKRO', MAKRO_NODES, MAKRO_LINKS]
  ]) {
    const ids = new Set(nodes.map((n) => n.id));
    const deg = new Map([...ids].map((id) => [id, 0]));
    for (const l of links) {
      assert.ok(ids.has(l.from) && ids.has(l.to), `[${name}] Invalid link endpoint in ${l.id}`);
      deg.set(l.from, deg.get(l.from) + 1);
      deg.set(l.to, deg.get(l.to) + 1);
    }
    for (const [id, d] of deg.entries()) {
      assert.ok(d >= 1, `[${name}] Orphan node detected: ${id}`);
    }
  }
  assert.ok(MAKRO_NODES.some((n) => n.id === 'ma9'), 'ma9 must be preserved');
  assert.ok(MAKRO_NODES.some((n) => n.id === 'ma10'), 'ma10 must be preserved');
});

console.log(`\nResult: ${passed}/8 pathfinder & topology tests passed.`);
