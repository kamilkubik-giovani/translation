(function () {
  'use strict';

  if (
    window.location.hostname !== 'giovani.lt' &&
    window.location.hostname !== 'www.giovani.lt'
  ) {
    return;
  }

  /* =========================================================
     PREKLADY
  ========================================================= */

  const translations = {
    'My order':
      'Mano užsakymas',

    'View order details':
      'Peržiūrėti užsakymo informaciją',

    'To view your order details, enter your order number and the email address used during checkout.':
      'Norėdami peržiūrėti užsakymo informaciją, įveskite užsakymo numerį ir el. pašto adresą, kurį naudojote pateikdami užsakymą.',

    'Order number':
      'Užsakymo numeris',

    'Your email':
      'Jūsų el. paštas',

    'This is the email address used for the order.':
      'Tai el. pašto adresas, kuris buvo naudojamas pateikiant užsakymą.',

    'View order':
      'Peržiūrėti užsakymą',

    /* DPD / pickup point widget */

    'Filter':
      'Filtras',

    'Search':
      'Ieškoti',

    'Pickup points':
      'Atsiėmimo punktai',

    'Pickup point':
      'Atsiėmimo punktas',

    'Pickup point type':
      'Atsiėmimo punkto tipas',

    'Serviced point':
      'Aptarnavimo punktas',

    'Carrier':
      'Vežėjas',

    /* pre prípad preklepu v doplnku */
    'Carier':
      'Vežėjas',

    'Choose':
      'Pasirinkti',

    'Choose pickup point':
      'Pasirinkti atsiėmimo punktą',

    'Opening hours':
      'Darbo laikas',

    'Pickup point ID':
      'Atsiėmimo punkto ID',

    'Box':
      'Paštomatas',

    'Locker':
      'Paštomatas',

    'Parcel locker':
      'Paštomatas',

    'Show on map':
      'Rodyti žemėlapyje',

    'Show details':
      'Rodyti informaciją',

    'Close':
      'Uždaryti',

    'Back':
      'Atgal',

    'Confirm':
      'Patvirtinti',

    'Select':
      'Pasirinkti',

    /* review consent */

    'I do not consent to receiving request to review the online store and its products':
      'Atsisakau gauti prašymus įvertinti internetinę parduotuvę ir jos produktus',

    'I do not consent to receiving requests to review the online store and its products':
      'Atsisakau gauti prašymus įvertinti internetinę parduotuvę ir jos produktus'
  };


  /* =========================================================
     ČIASTOČNÉ PREKLADY
  ========================================================= */

  const partialTranslations = [
    {
      pattern:
        /I do not consent to receiving requests? to review the online store and its products/gi,

      replacement:
        'Atsisakau gauti prašymus įvertinti internetinę parduotuvę ir jos produktus'
    },

    {
      pattern:
        /I do not consent to receiving requests? to review online store and its products/gi,

      replacement:
        'Atsisakau gauti prašymus įvertinti internetinę parduotuvę ir jos produktus'
    }
  ];


  /* =========================================================
     PLACEHOLDERY
  ========================================================= */

  const placeholderTranslations = {
    'e.g. 123456':
      'pvz., 123456',

    'e.g. john.doe@example.com':
      'pvz., john.doe@example.com',

    'Search':
      'Ieškoti',

    'Search pickup point':
      'Ieškoti atsiėmimo punkto',

    'Search pickup points':
      'Ieškoti atsiėmimo punktų'
  };


  /* =========================================================
     NASTAVENIA
  ========================================================= */

  const SKIP_TAGS = new Set([
    'SCRIPT',
    'STYLE',
    'NOSCRIPT',
    'CODE',
    'PRE',
    'TEXTAREA'
  ]);

  const observedDocuments = new WeakSet();
  const iframeLoadHandlers = new WeakSet();


  /* =========================================================
     POMOCNÉ FUNKCIE
  ========================================================= */

  function cleanText(value) {
    return String(value || '')
      .replace(/\u00a0/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }


  const normalizedTranslations = new Map();

  Object.keys(translations).forEach(function (source) {
    normalizedTranslations.set(
      cleanText(source).toLowerCase(),
      translations[source]
    );
  });


  function getExactTranslation(value) {
    return normalizedTranslations.get(
      cleanText(value).toLowerCase()
    );
  }


  function applyPartialTranslations(value) {
    let result = String(value || '');

    partialTranslations.forEach(function (item) {
      result = result.replace(
        item.pattern,
        item.replacement
      );
    });

    return result;
  }


  /* =========================================================
     META DATA PRE /my-order/
  ========================================================= */

  function isMyOrderPage() {
    return (
      window.location.pathname === '/my-order/' ||
      window.location.pathname === '/my-order'
    );
  }


  function updatePageMetadata() {
    if (!isMyOrderPage()) return;
    if (!document.head) return;

    const title =
      'Mano užsakymo informacija | Giovani';

    const description =
      'Peržiūrėkite savo Giovani užsakymo informaciją įvedę užsakymo numerį ir užsakymo metu naudotą el. pašto adresą.';

    document.title = title;

    let metaDescription =
      document.querySelector(
        'meta[name="description"]'
      );

    if (!metaDescription) {
      metaDescription =
        document.createElement('meta');

      metaDescription.setAttribute(
        'name',
        'description'
      );

      document.head.appendChild(
        metaDescription
      );
    }

    metaDescription.setAttribute(
      'content',
      description
    );


    let ogTitle =
      document.querySelector(
        'meta[property="og:title"]'
      );

    if (!ogTitle) {
      ogTitle =
        document.createElement('meta');

      ogTitle.setAttribute(
        'property',
        'og:title'
      );

      document.head.appendChild(
        ogTitle
      );
    }

    ogTitle.setAttribute(
      'content',
      title
    );


    let ogDescription =
      document.querySelector(
        'meta[property="og:description"]'
      );

    if (!ogDescription) {
      ogDescription =
        document.createElement('meta');

      ogDescription.setAttribute(
        'property',
        'og:description'
      );

      document.head.appendChild(
        ogDescription
      );
    }

    ogDescription.setAttribute(
      'content',
      description
    );
  }


  /* =========================================================
     TEXTOVÉ UZLY
  ========================================================= */

  function translateTextNode(node) {
    if (!node) return;

    const parent =
      node.parentElement;

    if (!parent) return;

    if (
      SKIP_TAGS.has(
        parent.tagName
      )
    ) {
      return;
    }

    const original =
      node.nodeValue;

    if (!original) return;


    /* presná zhoda */

    const exactTranslation =
      getExactTranslation(original);

    if (exactTranslation) {
      const leading =
        original.match(/^\s*/)?.[0] || '';

      const trailing =
        original.match(/\s*$/)?.[0] || '';

      node.nodeValue =
        leading +
        exactTranslation +
        trailing;

      return;
    }


    /* čiastočná zhoda */

    const translated =
      applyPartialTranslations(original);

    if (translated !== original) {
      node.nodeValue =
        translated;
    }
  }


  function translateTextNodes(root) {
    if (!root) return;

    if (
      root.nodeType ===
      Node.TEXT_NODE
    ) {
      translateTextNode(root);
      return;
    }

    let walker;

    try {
      walker =
        root.ownerDocument
          ? root.ownerDocument.createTreeWalker(
              root,
              NodeFilter.SHOW_TEXT,
              {
                acceptNode: function (node) {
                  if (
                    node.parentElement &&
                    SKIP_TAGS.has(
                      node.parentElement.tagName
                    )
                  ) {
                    return NodeFilter.FILTER_REJECT;
                  }

                  return NodeFilter.FILTER_ACCEPT;
                }
              }
            )
          : document.createTreeWalker(
              root,
              NodeFilter.SHOW_TEXT
            );

    } catch (e) {
      return;
    }

    const nodes = [];

    while (
      walker.nextNode()
    ) {
      nodes.push(
        walker.currentNode
      );
    }

    nodes.forEach(
      translateTextNode
    );
  }


  /* =========================================================
     ATRIBÚTY
  ========================================================= */

  function translateAttributes(root) {
    if (
      !root ||
      !root.querySelectorAll
    ) {
      return;
    }


    /* placeholder */

    root
      .querySelectorAll('[placeholder]')
      .forEach(function (element) {

        const original =
          cleanText(
            element.getAttribute(
              'placeholder'
            )
          );

        const translated =
          placeholderTranslations[
            original
          ] ||
          getExactTranslation(
            original
          );

        if (translated) {
          element.setAttribute(
            'placeholder',
            translated
          );
        }
      });


    /* title + aria-label */

    root
      .querySelectorAll(
        '[title], [aria-label]'
      )
      .forEach(function (element) {

        [
          'title',
          'aria-label'
        ].forEach(function (attribute) {

          if (
            !element.hasAttribute(
              attribute
            )
          ) {
            return;
          }

          const original =
            element.getAttribute(
              attribute
            );

          if (!original) return;

          const exact =
            getExactTranslation(
              original
            );

          if (exact) {
            element.setAttribute(
              attribute,
              exact
            );

            return;
          }

          const translated =
            applyPartialTranslations(
              original
            );

          if (
            translated !== original
          ) {
            element.setAttribute(
              attribute,
              translated
            );
          }
        });
      });


    /* input / button value */

    root
      .querySelectorAll(
        'input, button'
      )
      .forEach(function (element) {

        const original =
          element.value;

        if (!original) return;

        const exact =
          getExactTranslation(
            original
          );

        if (exact) {
          element.value =
            exact;

          element.setAttribute(
            'value',
            exact
          );

          return;
        }

        const translated =
          applyPartialTranslations(
            original
          );

        if (
          translated !== original
        ) {
          element.value =
            translated;

          element.setAttribute(
            'value',
            translated
          );
        }
      });
  }


  /* =========================================================
     PREKLAD ROOT ELEMENTU
  ========================================================= */

  function translateRoot(root) {
    if (!root) return;

    translateTextNodes(root);
    translateAttributes(root);
  }


  /* =========================================================
     SHADOW DOM
  ========================================================= */

  function translateShadowRoot(
    shadowRoot
  ) {
    if (!shadowRoot) return;

    translateRoot(
      shadowRoot
    );

    shadowRoot
      .querySelectorAll('*')
      .forEach(function (host) {

        if (
          host.shadowRoot
        ) {
          translateShadowRoot(
            host.shadowRoot
          );
        }
      });
  }


  function translateAllShadowRoots(
    rootDocument
  ) {
    const doc =
      rootDocument || document;

    if (
      !doc.querySelectorAll
    ) {
      return;
    }

    doc
      .querySelectorAll('*')
      .forEach(function (host) {

        if (
          host.shadowRoot
        ) {
          translateShadowRoot(
            host.shadowRoot
          );
        }
      });
  }


  /* =========================================================
     IFRAME
  ========================================================= */

  function getIframeDocument(
    iframe
  ) {
    try {
      return (
        iframe.contentDocument ||
        iframe.contentWindow?.document ||
        null
      );

    } catch (e) {

      /*
       * Cross-origin iframe.
       * Prehliadač prístup nepovolí.
       */

      return null;
    }
  }


  function translateIframe(
    iframe
  ) {
    const iframeDocument =
      getIframeDocument(
        iframe
      );

    if (
      !iframeDocument ||
      !iframeDocument.body
    ) {
      return;
    }

    translateRoot(
      iframeDocument.body
    );

    translateAllShadowRoots(
      iframeDocument
    );

    observeDocument(
      iframeDocument
    );

    /*
     * Ak iframe obsahuje ďalší iframe,
     * skontrolujeme aj ten.
     */

    iframeDocument
      .querySelectorAll('iframe')
      .forEach(function (nestedIframe) {
        translateIframe(
          nestedIframe
        );
      });
  }


  function prepareIframe(
    iframe
  ) {
    if (!iframe) return;

    translateIframe(
      iframe
    );

    if (
      !iframeLoadHandlers.has(
        iframe
      )
    ) {
      iframeLoadHandlers.add(
        iframe
      );

      iframe.addEventListener(
        'load',
        function () {

          window.setTimeout(
            function () {
              translateIframe(
                iframe
              );
            },
            50
          );

          window.setTimeout(
            function () {
              translateIframe(
                iframe
              );
            },
            300
          );

          window.setTimeout(
            function () {
              translateIframe(
                iframe
              );
            },
            1000
          );
        }
      );
    }
  }


  function translateAllIframes(
    rootDocument
  ) {
    const doc =
      rootDocument || document;

    if (
      !doc.querySelectorAll
    ) {
      return;
    }

    doc
      .querySelectorAll('iframe')
      .forEach(function (iframe) {

        prepareIframe(
          iframe
        );
      });
  }


  /* =========================================================
     MUTATION OBSERVER
  ========================================================= */

  function observeDocument(
    doc
  ) {
    if (!doc) return;

    if (
      observedDocuments.has(
        doc
      )
    ) {
      return;
    }

    observedDocuments.add(
      doc
    );

    const target =
      doc.documentElement ||
      doc.body;

    if (!target) return;

    let scheduled = false;

    const observer =
      new MutationObserver(
        function () {

          if (scheduled) {
            return;
          }

          scheduled = true;

          window.requestAnimationFrame(
            function () {
              scheduled = false;

              if (
                doc.body
              ) {
                translateRoot(
                  doc.body
                );
              }

              translateAllShadowRoots(
                doc
              );

              translateAllIframes(
                doc
              );
            }
          );
        }
      );

    observer.observe(
      target,
      {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: [
          'placeholder',
          'value',
          'title',
          'aria-label'
        ]
      }
    );
  }


  /* =========================================================
     HLAVNÝ PREKLAD
  ========================================================= */

  function translateEverything() {
    if (
      !document.body
    ) {
      return;
    }

    translateRoot(
      document.body
    );

    translateAllShadowRoots(
      document
    );

    translateAllIframes(
      document
    );

    updatePageMetadata();
  }


  /* =========================================================
     START
  ========================================================= */

  function start() {
    translateEverything();

    observeDocument(
      document
    );


    /*
     * Shoptet a externé doplnky sa
     * môžu načítať neskôr.
     */

    [
      100,
      300,
      750,
      1500,
      3000,
      5000
    ].forEach(function (delay) {

      window.setTimeout(
        translateEverything,
        delay
      );
    });
  }


  if (
    document.readyState ===
    'loading'
  ) {

    document.addEventListener(
      'DOMContentLoaded',
      start,
      {
        once: true
      }
    );

  } else {

    start();
  }

})();
