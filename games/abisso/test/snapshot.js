// games/abisso/test/snapshot.js
'use strict';
// 20261221 ++ RG #golden_snapshots
// Simulation state used by the harness stateHash(): everything that must be identical for two runs to count as the same game.
module.exports = (hook, encodeStable) => {
  const game = hook.game, level = game.L, noObjects = new Map();
  const fixed = value => encodeStable(value, noObjects);
  const sub = game.sub;
  return {
    sub: fixed({ x: sub.x, y: sub.y, vx: sub.vx, vy: sub.vy, face: sub.face, hull: sub.hull, battery: sub.battery, lamp: sub.lamp, sonarT: sub.sonarT, aboard: sub.aboard.map(diver => level.divers.indexOf(diver)) }),
    divers: level.divers.map(diver => fixed({ state: diver.state, x: diver.x, y: diver.y, air: diver.air })),
    pulses: fixed(game.pulses),
    silt: fixed(game.silt),
    saved: level.saved, lost: level.lost, score: game.score, particles: game.parts.length,
    camera: fixed([game.camX, game.camY]), clock: game.clock, frame: game.frame,
  };
};
