import type { CurtainState } from '../components/CurtainStage';

const SCROLL_LOCK_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
  'Spacebar',
]);

/**
 * Pure policy: vertical page scrolling must remain strictly locked while the
 * opening curtains are closed or still parting, and unlock once fully open.
 */
export function shouldLockScrollForCurtainState(state: CurtainState): boolean {
  return state !== 'open';
}

/**
 * Returns true when a keyboard key would normally scroll the page vertically.
 * Leaves activation keys like Enter and Tab functional for accessibility.
 */
export function isScrollPreventedKey(key: string): boolean {
  return SCROLL_LOCK_KEYS.has(key);
}

/**
 * Applies a cross-browser (Desktop + iOS Safari/iPhone) vertical scroll lock at top=0
 * and returns an idempotent cleanup function that restores exact prior styles and listeners.
 */
export function lockPageScroll(): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }

  const html = document.documentElement;
  const body = document.body;

  const prevHtmlOverflow = html.style.overflow;
  const prevHtmlHeight = html.style.height;
  const prevHtmlOverscroll = html.style.overscrollBehavior;
  const prevHtmlTouchAction = html.style.touchAction;

  const prevBodyOverflow = body.style.overflow;
  const prevBodyPosition = body.style.position;
  const prevBodyTop = body.style.top;
  const prevBodyLeft = body.style.left;
  const prevBodyRight = body.style.right;
  const prevBodyWidth = body.style.width;
  const prevBodyHeight = body.style.height;
  const prevBodyOverscroll = body.style.overscrollBehavior;
  const prevBodyTouchAction = body.style.touchAction;
  const prevBodyPaddingRight = body.style.paddingRight;

  // Measure classic scrollbar width on desktop before locking so unlocking never jumps horizontally
  const scrollbarGap = Math.max(0, window.innerWidth - html.clientWidth);

  window.scrollTo(0, 0);

  html.dataset.scrollLocked = 'true';
  html.style.overflow = 'hidden';
  html.style.height = '100%';
  html.style.overscrollBehavior = 'none';
  html.style.touchAction = 'none';

  body.style.overflow = 'hidden';
  body.style.position = 'fixed';
  body.style.top = '0';
  body.style.left = '0';
  body.style.right = '0';
  body.style.width = '100%';
  body.style.height = '100%';
  body.style.overscrollBehavior = 'none';
  body.style.touchAction = 'none';
  if (scrollbarGap > 0) {
    body.style.paddingRight = `${scrollbarGap}px`;
  }

  const preventDefault = (event: Event) => {
    event.preventDefault();
  };

  const preventScrollKeys = (event: KeyboardEvent) => {
    if (isScrollPreventedKey(event.key)) {
      event.preventDefault();
    }
  };

  const snapToTop = () => {
    if (window.scrollY !== 0) {
      window.scrollTo(0, 0);
    }
  };

  window.addEventListener('wheel', preventDefault, { passive: false });
  window.addEventListener('touchmove', preventDefault, { passive: false });
  window.addEventListener('keydown', preventScrollKeys, { passive: false });
  window.addEventListener('scroll', snapToTop, { passive: true });

  let released = false;

  return () => {
    if (released) return;
    released = true;

    window.removeEventListener('wheel', preventDefault);
    window.removeEventListener('touchmove', preventDefault);
    window.removeEventListener('keydown', preventScrollKeys);
    window.removeEventListener('scroll', snapToTop);

    html.dataset.scrollLocked = 'false';
    html.style.overflow = prevHtmlOverflow;
    html.style.height = prevHtmlHeight;
    html.style.overscrollBehavior = prevHtmlOverscroll;
    html.style.touchAction = prevHtmlTouchAction;

    body.style.overflow = prevBodyOverflow;
    body.style.position = prevBodyPosition;
    body.style.top = prevBodyTop;
    body.style.left = prevBodyLeft;
    body.style.right = prevBodyRight;
    body.style.width = prevBodyWidth;
    body.style.height = prevBodyHeight;
    body.style.overscrollBehavior = prevBodyOverscroll;
    body.style.touchAction = prevBodyTouchAction;
    body.style.paddingRight = prevBodyPaddingRight;

    window.scrollTo(0, 0);
  };
}
