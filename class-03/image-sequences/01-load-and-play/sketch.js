// 01 · Load and Play
// An image sequence is a folder of numbered photos: frames/001.jpg to frames/116.jpg.
// Sequencer loads them all, then plays them like a GIF.
// There is no p5.js here. This is the library by itself.
//
// Sequencer is by Andreas Gysin (MIT licence): https://github.com/ertdfgcvb/Sequencer
// The cloud photos come from its examples.

// the address ends in a commit, so the library can't change under this sketch
import Sequencer from 'https://cdn.jsdelivr.net/gh/ertdfgcvb/Sequencer@0fdc15314a46e4629fe55ba8139261ad5e4c85e7/dist/sequencer.min.js';

const label = document.querySelector('#label');
const progress = document.querySelector('#progress');

const seq = Sequencer.make({
  canvas: document.querySelector('#sequence'),

  // give the first and the last file. Sequencer works out the ones in between.
  from: 'frames/001.jpg',
  to: 'frames/116.jpg',

  playMode: 'auto', // play by itself
  interval: 66,     // milliseconds between photos, about 15 a second
  loop: 'pong',     // forward, then backward. 'loop' jumps back to the start.
  scaleMode: 'cover', // fill the screen and crop the edges, like CSS

  // runs each time one photo arrives
  imageLoad: (e) => {
    label.textContent = 'loading ' + e.count + ' of ' + e.total;
    progress.style.width = (e.count / e.total * 100) + '%';
  },

  // runs once, when every photo has arrived. Then it starts playing.
  queueComplete: (e) => {
    label.textContent = e.total + ' photos, playing';
    progress.style.opacity = 0;
  },
});

// the canvas fills the window, and follows it when the window changes size
seq.size(window.innerWidth, window.innerHeight);
window.addEventListener('resize', () => {
  seq.size(window.innerWidth, window.innerHeight);
});
