// games/fiamma/test/scenarios.js
'use strict';
// Scenarios run both by the Node golden (golden.js) and by the browser golden (engine/test/e2e/golden.js): the same level, the same seeded
// Math.random and the same input timeline, so their frames can be compared.
// Actions: [kind, keyCode] with kind = 'tap' | 'down' | 'up', keyed by the frame in which they are applied.
const FLAME_ACTIONS = { 200: ['down', 'KeyX'], 320: ['up', 'KeyX'], 500: ['down', 'KeyC'], 580: ['up', 'KeyC'], 800: ['down', 'KeyZ'], 880: ['up', 'KeyZ'], 1100: ['tap', 'Space'], 1400: ['down', 'KeyC'], 1500: ['up', 'KeyC'] };

// level: null = the title screen; policySeed: seed of randomKeysPolicy (null = no arrow keys); query: the same level in the browser.
const withQuery = scenario => ({ ...scenario, query: scenario.level ? '&livello=' + scenario.level : '' });
const SHARED_SCENARIOS = Object.fromEntries(Object.entries({
  C01: { id: 'C01', seed: 6001, level: null, frames: 240, policySeed: null, actions: {} },
  C02: { id: 'C02', seed: 6002, level: 1, frames: 2400, policySeed: 11, actions: FLAME_ACTIONS },
  C03: { id: 'C03', seed: 6003, level: 2, frames: 2400, policySeed: 22, actions: FLAME_ACTIONS },
  C04: { id: 'C04', seed: 6004, level: 3, frames: 2400, policySeed: 33, actions: FLAME_ACTIONS },
}).map(([id, scenario]) => [id, withQuery(scenario)]));

module.exports = { FLAME_ACTIONS, SHARED_SCENARIOS };
