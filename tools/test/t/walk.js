const [a, b] = c; await a.enter({ at: [440, -70, -Math.PI/2], name: 'Defne', h: 10, look: 1 }); await b.enter({ at: [437, -72, -Math.PI/2], name: 'Kerem', h: 10, look: 3 }); await wait(3.2);
// Kerem asks to walk with Defne through the E prompt
log('prompt', await b.G(() => document.querySelector('#prompt').innerText)); await b.key('KeyE'); await wait(.4); log('mate', await b.G(() => G.P.mate?.name));
await a.pg.keyboard.down('KeyW'); const d = []; for (let k = 0; k < 10; k++) { await wait(.7); if (k === 4) await a.pg.keyboard.down('ShiftLeft'); if (k === 8) await a.pg.keyboard.up('ShiftLeft'); const q = await b.G(() => [+Math.hypot(G.P.x - G.mates[0].x, G.P.z - G.mates[0].z).toFixed(2), +G.P.speed.toFixed(1), +G.mates[0].a.v.toFixed(1), !!G.P.mate]); d.push(q); } if (1) await a.shot('n2a'); await b.shot('n2b'); await a.pg.keyboard.up('KeyW'); log('distance, my speed, friend speed', d);
await wait(1); await b.key('KeyW', .3); await wait(.3); log('own way', await b.G(() => !G.P.mate));
// gestures, words, wave
await a.G(() => G.speak(2)); await b.G(() => G.gesture('dance')); await wait(.6); await a.shot('n3a'); await b.shot('n3b'); await wait(1); await a.key('KeyB'); await wait(.35); await b.shot('n3c');
// list panel
await b.key('KeyK'); await wait(.5); await b.shot('n4b'); log('panel', await b.G(() => document.querySelector('#mates .ppl')?.innerText)); await b.key('Escape');
