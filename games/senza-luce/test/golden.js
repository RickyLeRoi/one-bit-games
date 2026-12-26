#!/usr/bin/env node
// games/senza-luce/test/golden.js
'use strict';
// 20261221 ++ RG #golden_snapshots
// Golden snapshots (engine/test/golden.js): shared scenarios, tutorial, daily challenge, scripted pilot, replay.
const { runGolden, framed, randomInput, replayScenario, sharedScenario, playLevel, decodeActions } = require('../../../engine/test/golden');
const { choosePlan, applyPlan } = require('./autopilot');
const { SHARED_SCENARIOS, NIGHT_ACTIONS } = require('./scenarios');

// Same driving as autopilot.playLevel: engine on first, a new plan every 4 frames, smoke when about to raise the alarm.
function scriptedPilot() {
  let plan = null;
  return (driver, i) => {
    const game = driver.game;
    driver.keyUp('Space');
    if (!game.boat.engineOn) { driver.keyUp('KeyX'); driver.keyDown('KeyX'); return; }
    driver.keyUp('KeyX');
    if (!plan || i % 4 === 0) plan = choosePlan(driver.hook);
    applyPlan(driver, plan);
    if (game.seen && game.alert > 55 && game.boat.smokes > 0 && !game.smokes.some(smoke => smoke.t < 200)) driver.keyDown('Space');
  };
}

runGolden('senza-luce', [
  ...Object.values(SHARED_SCENARIOS).map(sharedScenario),
  { id: 'N05', seed: 7005, run: framed({ start: driver => { driver.tap('Enter'); driver.tap('Enter'); }, frames: 1500, input: randomInput(55, decodeActions(NIGHT_ACTIONS)) }) },
  { id: 'N06', seed: 7006, run: framed({ start: driver => driver.play(driver.hook.dailySpec('2026-10-13')), frames: 1800, input: randomInput(66, decodeActions(NIGHT_ACTIONS)) }) },
  { id: 'N07', seed: 7007, run: framed({ start: playLevel(1), frames: 3000, input: scriptedPilot() }) },
  replayScenario({ id: 'N08', seed: 7008, level: 2, frames: 1500, input: randomInput(88, decodeActions(NIGHT_ACTIONS)) }),
]);
