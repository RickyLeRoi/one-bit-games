#!/usr/bin/env node
// games/abisso/test/golden.js
'use strict';
// 20261221 ++ RG #golden_snapshots
// Golden snapshots (engine/test/golden.js): shared scenarios, tutorial, daily challenge, scripted pilot, replay.
const { runGolden, framed, randomInput, replayScenario, sharedScenario, playLevel, decodeActions } = require('../../../engine/test/golden');
const { createPilot } = require('./autopilot');
const { SHARED_SCENARIOS, DIVE_ACTIONS } = require('./scenarios');

// The pilot reads the level, so it is created on the first frame, once the level has started.
function scriptedPilot() {
  let decide = null;
  return driver => {
    if (!decide) decide = createPilot(driver.hook);
    driver.set(decide());
  };
}

runGolden('abisso', [
  ...Object.values(SHARED_SCENARIOS).map(sharedScenario),
  { id: 'B05', seed: 5005, run: framed({ start: driver => { driver.tap('Enter'); driver.tap('Enter'); }, frames: 1500, input: randomInput(55, decodeActions(DIVE_ACTIONS)) }) },
  { id: 'B06', seed: 5006, run: framed({ start: driver => driver.play(driver.hook.dailySpec('2026-10-13')), frames: 1800, input: randomInput(66, decodeActions(DIVE_ACTIONS)) }) },
  { id: 'B07', seed: 5007, run: framed({ start: playLevel(1), frames: 3000, input: scriptedPilot() }) },
  replayScenario({ id: 'B08', seed: 5008, level: 2, frames: 1500, input: randomInput(88, decodeActions(DIVE_ACTIONS)) }),
]);
