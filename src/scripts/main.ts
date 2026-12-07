/** The site's only client bundle. Each feature checks for its own markup. */
import { initSky } from './sky';
import { initNav } from './nav';
import { initAnchors } from './anchors';
import { initCopyEmail } from './copy-email';
import { initReveal } from './reveal';
import { initFolder } from './folder';
import { initBackLinks } from './back-link';
import { initWindowParallax } from './parallax';

const features = [initSky, initNav, initAnchors, initCopyEmail, initReveal, initFolder, initBackLinks, initWindowParallax];

for (const init of features) {
  try {
    init();
  } catch (error) {
    // One broken feature should not take the others down.
    console.error(error);
  }
}
