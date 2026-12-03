(function () {
  'use strict';

  if (
    window.location.hostname !== 'giovani.lt' &&
    window.location.hostname !== 'www.giovani.lt'
  ) {
    return;
  }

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

    // Pickup widget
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

    'Select':
      'Pasirinkti',

    'Confirm':
      'Patvirtinti',

    'Close':
      'Uždaryti',

    'Back':
      'Atgal',

    // Review consent
    'I do not consent to receiving request to review the online store and its products':
      'Atsisakau gauti prašymus įvertinti internetinę parduotuvę ir jos produktus',

    'I do not consent to receiving requests to review the online store and its products':
      'Atsisakau gauti prašymus įvertinti internetinę parduotuvę ir jos produktus'
  };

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

  const SKIP_TAGS = new Set([
    'SCRIPT',
    'STYLE',
    'NOSCRIPT',
    'CODE',
    'PRE',
    'TEXTAREA'
  ]);

  function cleanText(value) {
    return String(value || '')
      .replace(/\u00a0/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  const normalizedTranslations = new Map(
    Object.entries(translations).map(
      function (entry) {
        return [
          cleanText(entry[0]).toLowerCase(),
          entry[1]
        ];
      }
    )
  );

  function getExactTranslation(value) {
    return normalizedTranslations.get(
      cleanText(value).toLowerCase()
    );
  }

  function applyPartialTranslations(value) {
    let result =
      String(value || '');

    partialTranslations.forEach(
      function (item) {
        result =
          result.replace(
            item.pattern,
            item.replacement
          );
      }
    );

    return result;
  }

  function translateTextNode(node) {
    if (
      !node ||
      !node.parentElement
    ) {
      return;
    }

    if (
      SKIP_TAGS.has(
        node.parentElement.tagName
      )
    ) {
      return;
    }

    const original =
      node.nodeValue;

    if (!original) return;

    const exact =
      getExactTranslation(
        original
      );

    if (exact) {
      const leading =
        original.match(/^\s*/)?.[0] || '';

      const trailing =
        original.match(/\s*$/)?.[0] || '';

      node.nodeValue =
        leading +
        exact +
        trailing;

      return;
    }

    const partial =
      applyPartialTranslations(
        original
      );

    if (
      partial !== original
    ) {
      node.nodeValue =
        partial;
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

    const doc =
      root.ownerDocument ||
      document;

    let walker;

    try {
      walker =
        doc.createTreeWalker(
          root,
          NodeFilter.SHOW_TEXT,
          {
            acceptNode:
              function (node) {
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

  function translateAttributes(root) {
    if (
      !root ||
      !root.querySelectorAll
    ) {
      return;
    }

    root
      .querySelectorAll(
        '[placeholder]'
      )
      .forEach(
        function (element) {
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
        }
      );

    root
      .querySelectorAll(
        '[title], [aria-label]'
      )
      .forEach(
        function (element) {
          [
            'title',
            'aria-label'
          ].forEach(
            function (attribute) {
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

              const partial =
                applyPartialTranslations(
                  original
                );

              if (
                partial !== original
              ) {
                element.setAttribute(
                  attribute,
                  partial
                );
              }
            }
          );
        }
      );

    root
      .querySelectorAll(
        'input, button'
      )
      .forEach(
        function (element) {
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

          const partial =
            applyPartialTranslations(
              original
            );

          if (
            partial !== original
          ) {
            element.value =
              partial;

            element.setAttribute(
              'value',
              partial
            );
          }
        }
      );
  }

  function translateRoot(root) {
    if (!root) return;

    translateTextNodes(
      root
    );

    translateAttributes(
      root
    );
  }

  function translateShadowRoots(doc) {
    if (
      !doc ||
      !doc.querySelectorAll
    ) {
      return;
    }

    doc
      .querySelectorAll('*')
      .forEach(
        function (host) {
          if (
            host.shadowRoot
          ) {
            translateRoot(
              host.shadowRoot
            );
          }
        }
      );
  }

  function fixPickupIframeOrigin() {
    document
      .querySelectorAll(
        'iframe[src*="/action/pickupPointWidget/"]'
      )
      .forEach(
        function (iframe) {
          try {
            const src =
              iframe.getAttribute('src');

            if (!src) return;

            const url =
              new URL(
                src,
                window.location.href
              );

            if (
              url.hostname !==
              window.location.hostname
            ) {
              url.hostname =
                window.location.hostname;

              const newSrc =
                url.pathname +
                url.search +
                url.hash;

              iframe.setAttribute(
                'src',
                newSrc
              );
            }

          } catch (e) {
            // nič
          }
        }
      );
  }

  function translatePickupWidgets() {
    const iframes =
      document.querySelectorAll(
        'iframe[src*="/action/pickupPointWidget/"]'
      );

    iframes.forEach(
      function (iframe) {
        try {
          const doc =
            iframe.contentDocument ||
            iframe.contentWindow?.document;

          if (
            !doc ||
            !doc.body
          ) {
            return;
          }

          translateRoot(
            doc.body
          );

          translateShadowRoots(
            doc
          );

          doc
            .querySelectorAll(
              '[placeholder]'
            )
            .forEach(
              function (element) {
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
              }
            );

        } catch (e) {
          // cross-origin alebo iná ochrana
        }
      }
    );
  }

  function isMyOrderPage() {
    return (
      window.location.pathname ===
        '/my-order/' ||
      window.location.pathname ===
        '/my-order'
    );
  }

  function updatePageMetadata() {
    if (
      !isMyOrderPage()
    ) {
      return;
    }

    const title =
      'Mano užsakymo informacija | Giovani';

    const description =
      'Peržiūrėkite savo Giovani užsakymo informaciją įvedę užsakymo numerį ir užsakymo metu naudotą el. pašto adresą.';

    document.title =
      title;

    let meta =
      document.querySelector(
        'meta[name="description"]'
      );

    if (!meta) {
      meta =
        document.createElement(
          'meta'
        );

      meta.setAttribute(
        'name',
        'description'
      );

      document.head.appendChild(
        meta
      );
    }

    meta.setAttribute(
      'content',
      description
    );
  }

  function translateEverything() {
    if (
      !document.body
    ) {
      return;
    }

    fixPickupIframeOrigin();

    translateRoot(
      document.body
    );

    translateShadowRoots(
      document
    );

    translatePickupWidgets();

    updatePageMetadata();
  }

  function start() {
    translateEverything();

    let scheduled =
      false;

    const observer =
      new MutationObserver(
        function () {
          if (
            scheduled
          ) {
            return;
          }

          scheduled =
            true;

          window.requestAnimationFrame(
            function () {
              scheduled =
                false;

              translateEverything();
            }
          );
        }
      );

    observer.observe(
      document.documentElement,
      {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: [
          'placeholder',
          'value',
          'title',
          'aria-label',
          'src'
        ]
      }
    );

    [
      100,
      300,
      750,
      1500,
      3000,
      5000
    ].forEach(
      function (delay) {
        window.setTimeout(
          translateEverything,
          delay
        );
      }
    );

    window.setInterval(
      function () {
        fixPickupIframeOrigin();
        translatePickupWidgets();
      },
      300
    );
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
