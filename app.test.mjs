import assert from 'node:assert/strict';
import { echoes } from './app.mjs';
assert.deepEqual(echoes(.25,0),[{time:0,gain:1}]);
assert.deepEqual(echoes(.25,.5).slice(0,3),[{time:0,gain:1},{time:.25,gain:.5},{time:.5,gain:.25}]);
assert.ok(echoes(.1,.6).every(mark=>mark.gain>=.02));

assert.deepEqual(echoes(.25, .5, 0), [{time:0,gain:1}]);
assert.deepEqual(echoes(.25, .5, .4).slice(0,3), [{time:0,gain:1},{time:.25,gain:.2},{time:.5,gain:.1}]);
assert.throws(() => echoes(-.25, .8), RangeError);
assert.throws(() => echoes(.25, 1.2), RangeError);
