// Language-swap motion: the old language fades out together, `swap()`
// exchanges the text while nothing is visible, then the new language
// settles in reading order. Exit is fast; entrance uses an exponential
// ease-out and a stagger capped well under the time a section takes to
// scroll into view, so below-fold sections never play choreography.

const EXIT_MS = 140;
const ENTER_MS = 300;
const FADE_ENTER_MS = 200;
const REDUCED_EXIT_MS = 80;
const REDUCED_ENTER_MS = 140;
const STAGGER_MS = 45;
const STAGGER_CAP_MS = 180;
const EXIT_EASE = "cubic-bezier(0.4, 0, 1, 1)";
const ENTER_EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

let activeRun = 0;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const cancelOwnAnimations = (elements) => {
  elements.forEach((el) => {
    el.getAnimations({ subtree: false }).forEach((animation) => animation.cancel());
  });
};

/**
 * Runs `swap` halfway through a fade so the language change itself is
 * never seen mid-flight. `exitTargets` fade and drift out, `enterTargets`
 * (defaults to `exitTargets`) rise in with a capped stagger, and
 * `fadeTargets` only crossfade opacity — used for persistent controls
 * whose text changes but whose box must stay put. `toEnglish` flips the
 * horizontal offset so the incoming language arrives from the side the
 * visitor chose. A newer call supersedes a run still in flight.
 */
const runLanguageTransition = (
  swap,
  { exitTargets = [], enterTargets, fadeTargets = [], toEnglish = false } = {}
) => {
  const enters = enterTargets ?? exitTargets;
  const all = [...new Set([...exitTargets, ...enters, ...fadeTargets])];

  if (!all.length || typeof document.body.animate !== "function") {
    swap();
    return;
  }

  const run = ++activeRun;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dir = toEnglish ? 1 : -1;
  const exitMs = reduced ? REDUCED_EXIT_MS : EXIT_MS;
  const enterMs = reduced ? REDUCED_ENTER_MS : ENTER_MS;
  const still = "translate(0px, 0px)";

  cancelOwnAnimations(all);

  const exitAnimations = [];
  exitTargets.forEach((el) => {
    exitAnimations.push(
      el.animate(
        [
          { opacity: 1, transform: still },
          {
            opacity: 0,
            transform: reduced ? still : `translate(${-dir * 4}px, -3px)`,
          },
        ],
        { duration: exitMs, easing: EXIT_EASE, fill: "forwards" }
      )
    );
  });
  fadeTargets.forEach((el) => {
    exitAnimations.push(
      el.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: exitMs,
        easing: EXIT_EASE,
        fill: "forwards",
      })
    );
  });

  (async () => {
    await sleep(exitMs);
    if (run !== activeRun) return;

    swap();
    exitAnimations.forEach((animation) => animation.cancel());

    enters.forEach((el, index) => {
      el.animate(
        [
          {
            opacity: 0,
            transform: reduced ? still : `translate(${dir * 10}px, 8px)`,
          },
          { opacity: 1, transform: still },
        ],
        {
          duration: enterMs,
          delay: reduced ? 0 : Math.min(index * STAGGER_MS, STAGGER_CAP_MS),
          easing: ENTER_EASE,
          fill: "backwards",
        }
      );
    });
    fadeTargets.forEach((el) => {
      el.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: reduced ? enterMs : FADE_ENTER_MS,
        easing: ENTER_EASE,
        fill: "backwards",
      });
    });
  })();
};

export { runLanguageTransition };
