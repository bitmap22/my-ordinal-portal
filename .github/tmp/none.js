// Temporary: the real catch-up, but only on the blocks where the portal's reader saw no inscription (the others are passed over here)
const {fill} = require('../daily-data/ord-fill.js'), BD = require('../daily-data/build-day.js');
fill('data', 30, async b => { if ((b.counts || {}).inscriptions > 0) throw new Error('passed over in this rehearsal'); return (await BD.rawBlockOf(b.height, b.hash)).bytes; }).then(r => console.log('REHEARSAL ' + JSON.stringify(r)));
