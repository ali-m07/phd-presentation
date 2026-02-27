import './style.css'
import Reveal from 'reveal.js';
import 'reveal.js/dist/reveal.css';
import 'reveal.js/dist/theme/black.css';

let deck = new Reveal({
  controls: true,
  progress: true,
  center: true,
  hash: true,
  slideNumber: 'c/t', // Shows current/total slide number
  transition: 'slide',
  width: 1100, // Make presentation wider
  height: 800, // Make presentation taller
  margin: 0.1,
  minScale: 0.2,
  maxScale: 2.0
});

deck.initialize();
