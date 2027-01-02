/* Scroll-reveal animations. Settings and usage notes are at the top of reveal.css. */
(() => {
  "use strict";

  const VISIBLE_RATIO = 0.15; // how much of an element must be visible before it reveals

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!("IntersectionObserver" in window) || !("MutationObserver" in window)) return;

  const pending = new Set();        // hidden, waiting to be scrolled to
  const handled = new WeakSet();    // already processed, so nothing ever plays twice
  const firstLoad = new WeakSet();  // present in the original page
  let settled = false;              // true once the page has loaded or the visitor interacts

  const toMs = value => {
    const number = parseFloat(value);
    if (!Number.isFinite(number)) return 0;
    return /[\d.]\s*s$/i.test(value.trim()) ? number * 1000 : number;
  };
  const cssTime = (element, name) => toMs(getComputedStyle(element).getPropertyValue(name));

  const onScreen = element => {
    const box = element.getBoundingClientRect();
    return box.width > 0 && box.height > 0 &&
      box.bottom > 0 && box.top < window.innerHeight;
  };

  const release = element => {
    pending.delete(element);
    viewport.unobserve(element);
  };

  const cleanUp = element => {
    element.removeAttribute("data-reveal-state");
    element.style.removeProperty("--reveal-delay");
    element.style.removeProperty("--reveal-own-transition");
    if (!element.getAttribute("style")) element.removeAttribute("style");
  };

  const showNow = element => {
    if (!pending.has(element)) return;
    release(element);
    element.setAttribute("data-reveal-state", "instant");
    requestAnimationFrame(() => requestAnimationFrame(() => cleanUp(element)));
  };

  const showAllNow = () => [...pending].forEach(showNow);

  const animateIn = (element, delay) => {
    release(element);
    element.style.setProperty("--reveal-delay", delay + "ms");
    element.setAttribute("data-reveal-state", "revealing");
    // Afterwards every trace is removed, so the element is exactly as it was authored.
    setTimeout(cleanUp, cssTime(element, "--reveal-duration") + delay + 60, element);
  };

  const viewport = new IntersectionObserver(entries => {
    const groups = new Map();
    for (const entry of entries) {
      const element = entry.target;
      if (!entry.isIntersecting || !pending.has(element)) continue;
      const screenHeight = entry.rootBounds ? entry.rootBounds.height : window.innerHeight;
      const tall = entry.boundingClientRect.height > screenHeight;
      if (!tall && entry.intersectionRatio < VISIBLE_RATIO - 0.001) continue;

      // The browser restored an earlier scroll position: this counts as first load.
      if (!settled && firstLoad.has(element)) { showNow(element); continue; }

      const parent = element.parentElement;
      const key = parent && parent.hasAttribute("data-reveal-group") ? parent : element;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(element);
    }
    for (const [key, items] of groups) {
      const limit = cssTime(key, "--reveal-stagger-max");
      const step = items.length > 1
        ? Math.min(cssTime(key, "--reveal-stagger"), limit / (items.length - 1)) : 0;
      items.forEach((element, index) => animateIn(element, Math.round(index * step)));
    }
  }, { threshold: [0, VISIBLE_RATIO] });

  // Finds revealable elements in and under a node, including children of groups.
  const collect = root => {
    if (root.nodeType !== Node.ELEMENT_NODE) return [];
    const groups = [...root.querySelectorAll("[data-reveal-group]")];
    if (root.hasAttribute("data-reveal-group")) groups.push(root);
    const nameChild = (group, child) => {
      if (!child.hasAttribute("data-reveal")) {
        child.setAttribute("data-reveal", group.getAttribute("data-reveal-group") || "up");
      }
    };
    groups.forEach(group => [...group.children].forEach(child => nameChild(group, child)));
    const parent = root.parentElement;
    if (parent && parent.hasAttribute("data-reveal-group")) nameChild(parent, root);

    const found = [...root.querySelectorAll("[data-reveal]")];
    if (root.hasAttribute("data-reveal")) found.unshift(root);
    return found;
  };

  const prepare = (elements, skipVisible) => {
    if (reducedMotion.matches) return;
    const fresh = elements.filter(element =>
      !handled.has(element) && element.getAttribute("data-reveal") !== "none");
    // Measure everything first, then change styles, to avoid repeated layout work.
    const jobs = fresh.map(element => ({
      element,
      skip: skipVisible && onScreen(element),
      transition: getComputedStyle(element).transition
    }));
    for (const { element, skip, transition } of jobs) {
      handled.add(element);
      if (skip) continue;
      if (transition) element.style.setProperty("--reveal-own-transition", transition);
      pending.add(element);
      element.setAttribute("data-reveal-state", "pending");
      viewport.observe(element);
    }
  };

  // Anchor links: show whatever will be on screen once the browser arrives at the target.
  const showTarget = hash => {
    if (!hash || hash.length < 2) return;
    let target = null;
    try { target = document.getElementById(decodeURIComponent(hash.slice(1))); } catch { return; }
    if (!target) return;
    const top = target.getBoundingClientRect().top;
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const arriving = [...pending].filter(element => {
      if (element === target || element.contains(target)) return true;
      const box = element.getBoundingClientRect();
      return box.bottom > top - offset && box.top < top - offset + window.innerHeight;
    });
    arriving.forEach(showNow);
  };

  document.addEventListener("click", event => {
    const link = event.target instanceof Element && event.target.closest("a[href*='#']");
    if (link && link.origin === location.origin && link.pathname === location.pathname &&
        link.search === location.search) showTarget(link.hash);
  });
  window.addEventListener("hashchange", () => showTarget(location.hash));

  // Keyboard focus: show the focused element and anything hidden around it.
  document.addEventListener("focusin", event => {
    for (let node = event.target; node instanceof Element; node = node.parentElement) showNow(node);
  });

  reducedMotion.addEventListener?.("change", () => { if (reducedMotion.matches) showAllNow(); });

  const settle = () => { settled = true; };
  ["wheel", "touchstart", "keydown", "pointerdown"].forEach(type =>
    window.addEventListener(type, settle, { once: true, passive: true }));
  const settleSoon = () => setTimeout(settle, 150);
  if (document.readyState === "complete") settleSoon();
  else window.addEventListener("load", settleSoon, { once: true });

  // Anything added later, or given a data-reveal attribute later, joins in automatically.
  const additions = new MutationObserver(records => {
    const added = new Set();
    const changed = new Set();
    for (const record of records) {
      if (record.type === "childList") {
        record.addedNodes.forEach(node => {
          if (node.isConnected) collect(node).forEach(element => added.add(element));
        });
      } else if (record.target.getAttribute("data-reveal") === "none") {
        showNow(record.target);
      } else if (record.target.isConnected) {
        collect(record.target).forEach(element => changed.add(element));
      }
    }
    prepare([...added], false);
    prepare([...changed], true); // never hide something the visitor can already see
  });

  try {
    const initial = collect(document.body);
    initial.forEach(element => firstLoad.add(element));
    prepare(initial, true);
    showTarget(location.hash);
    additions.observe(document.body, {
      childList: true, subtree: true,
      attributes: true, attributeFilter: ["data-reveal", "data-reveal-group"]
    });
  } catch (error) {
    showAllNow(); // never leave content hidden
    console.error("reveal.js:", error);
  }
})();
