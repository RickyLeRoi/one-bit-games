// games/senza-luce/test/scenarios.js
'use strict';
// Scenarios run both by the Node golden (golden.js) and by the browser golden (engine/test/e2e/golden.js): the same level, the same seeded
// Math.random and the same input timeline, so their frames can be compared.
// Actions: [kind, keyCode] with kind = 'tap' | 'down' | 'up', keyed by the frame in which they are applied.
const NIGHT_ACTIONS = { 10: ['tap', 'KeyX'], 500: ['tap', 'Space'], 900: ['down', 'ShiftLeft'], 1100: ['up', 'ShiftLeft'], 1400: ['tap', 'KeyX'], 1500: ['tap', 'KeyX'], 1800: ['tap', 'Space'] };

// level: null = the title screen; policySeed: seed of randomKeysPolicy (null = no arrow keys); query: the same level in the browser.
const withQuery = scenario => ({ ...scenario, query: scenario.level ? '&livello=' + scenario.level : '' });
const SHARED_SCENARIOS = Object.fromEntries(Object.entries({
  N01: { id: 'N01', seed: 7001, level: null, frames: 240, policySeed: null, actions: {} },
  N02: { id: 'N02', seed: 7002, level: 1, frames: 2400, policySeed: 11, actions: NIGHT_ACTIONS },
  N03: { id: 'N03', seed: 7003, level: 2, frames: 2400, policySeed: 22, actions: NIGHT_ACTIONS },
  N04: { id: 'N04', seed: 7004, level: 3, frames: 2400, policySeed: 33, actions: NIGHT_ACTIONS },
}).map(([id, scenario]) => [id, withQuery(scenario)]));

module.exports = { NIGHT_ACTIONS, SHARED_SCENARIOS };
