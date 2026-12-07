(function () {
  'use strict';

  const SOURCE = 'Es ist nicht möglich, mehr als 3 Stück zu kaufen.';
  const TARGET = 'It is not possible to purchase more than 3 pieces.';

  function replaceText(root) {
    if (!root) return;

    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_TEXT
    );

    const nodes = [];

    while (walker.nextNode()) {
      nodes.push(walker.currentNode);
    }

    nodes.forEach(function (node) {
      if (!node.nodeValue) return;

      if (node.nodeValue.includes(SOURCE)) {
        node.nodeValue = node.nodeValue.replaceAll(
          SOURCE,
          TARGET
        );
      }
    });
  }

  function run() {
    if (!document.body) return;
    replaceText(document.body);
  }

  function start() {
    run();

    const observer = new MutationObserver(function () {
      run();
    });

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      characterData: true
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded',
      start,
      { once: true }
    );
  } else {
    start();
  }
})();
