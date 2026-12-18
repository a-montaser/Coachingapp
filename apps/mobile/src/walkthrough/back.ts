import { useEffect, useRef } from 'react';

/**
 * One back route for the whole walkthrough: the Android back button, the iOS edge swipe and every on-screen
 * arrow end up here. A screen with its own inner pages (booking phases, a booking's details, the code step)
 * registers a handler; the newest one wins, else the root's history pops.
 */
type Entry = { current: () => void };
const screens: Entry[] = [];
let root: () => boolean = () => false;

export function setRootBack(fn: () => boolean) {
  root = fn;
}
export function useBack(fn: () => void, active = true) {
  const ref = useRef(fn);
  useEffect(() => {
    ref.current = fn;
  });
  useEffect(() => {
    if (!active) return;
    screens.push(ref);
    return () => {
      screens.splice(screens.indexOf(ref), 1);
    };
  }, [active]);
}
/** false when there is nowhere left to go (Android then leaves the app). */
export function goBack() {
  const top = screens[screens.length - 1];
  if (top) {
    top.current();
    return true;
  }
  return root();
}
export const canGoBack = (rootCan: boolean) => screens.length > 0 || rootCan;
