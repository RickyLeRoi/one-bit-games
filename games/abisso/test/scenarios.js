// games/abisso/test/scenarios.js
'use strict';
// Scenarios run both by the Node golden (golden.js) and by the browser golden (engine/test/e2e/golden.js): the same level, the same seeded
// Math.random and the same input timeline, so their frames can be compared.
// Actions: [kind, keyCode] with kind = 'tap' | 'down' | 'up', keyed by the frame in which they are applied.
const DIVE_ACTIONS = { 200: ['tap', 'Space'], 500: ['tap', 'KeyX'], 700: ['tap', 'KeyX'], 900: ['tap', 'Space'], 1300: ['down', 'ArrowDown'], 1500: ['up', 'ArrowDown'] };

// level: null = the title screen; policySeed: seed of randomKeysPolicy (null = no arrow keys); query: the same level in the browser.
const withQuery = scenario => ({ ...scenario, query: scenario.level ? '&livello=' + scenario.level : '' });
const SHARED_SCENARIOS = Object.fromEntries(Object.entries({
  B01: { id: 'B01', seed: 5001, level: null, frames: 240, policySeed: null, actions: {} },
  B02: { id: 'B02', seed: 5002, level: 1, frames: 2400, policySeed: 11, actions: DIVE_ACTIONS },
  B03: { id: 'B03', seed: 5003, level: 2, frames: 2400, policySeed: 22, actions: DIVE_ACTIONS },
  B04: { id: 'B04', seed: 5004, level: 3, frames: 2400, policySeed: 33, actions: DIVE_ACTIONS },
}).map(([id, scenario]) => [id, withQuery(scenario)]));

module.exports = { DIVE_ACTIONS, SHARED_SCENARIOS };
