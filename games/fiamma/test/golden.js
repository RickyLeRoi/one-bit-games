#!/usr/bin/env node
// games/fiamma/test/golden.js
'use strict';
// 20261221 ++ RG #golden_snapshots
// Golden snapshots (engine/test/golden.js): shared scenarios, tutorial, daily challenge, scripted pilot, replay.
const { runGolden, framed, randomInput, replayScenario, sharedScenario, playLevel, decodeActions } = require('../../../engine/test/golden');
const { createPilot, applyKeys } = require('./autopilot');
const { SHARED_SCENARIOS, FLAME_ACTIONS } = require('./scenarios');

// The pilot reads the level, so it is created on the first frame, once the level has started.
function scriptedPilot() {
  let decide = null;
  return driver => {
    if (!decide) decide = createPilot(driver.hook);
    const decision = decide();
    applyKeys(driver, decision.keys);
    if (decision.grab) driver.keyDown('Space'); else driver.keyUp('Space');
  };
}

runGolden('fiamma', [
  ...Object.values(SHARED_SCENARIOS).map(sharedScenario),
  { id: 'C05', seed: 6005, run: framed({ start: driver => { driver.tap('Enter'); driver.tap('Enter'); }, frames: 1500, input: randomInput(55, decodeActions(FLAME_ACTIONS)) }) },
  { id: 'C06', seed: 6006, run: framed({ start: driver => driver.play(driver.hook.dailySpec('2026-10-13')), frames: 1800, input: randomInput(66, decodeActions(FLAME_ACTIONS)) }) },
  { id: 'C07', seed: 6007, run: framed({ start: playLevel(1), frames: 3000, input: scriptedPilot() }) },
  replayScenario({ id: 'C08', seed: 6008, level: 2, frames: 1500, input: randomInput(88, decodeActions(FLAME_ACTIONS)) }),
]);
