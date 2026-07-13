/* Meridian DS — loader resiliente.
   Tenta carregar o bundle compilado (_ds_bundle.js); se ausente, compila os
   fontes .jsx dos componentes com Babel (runtime clássico) e expõe o
   namespace em window.__dsNS (Promise<objeto com todos os componentes>). */
(function () {
  var base = document.currentScript.src.replace(/ds-loader\.js.*$/, '');
  var FILES = [
    'actions/Button.jsx', 'actions/TextLink.jsx',
    'forms/Input.jsx', 'forms/Select.jsx', 'forms/Checkbox.jsx', 'forms/Radio.jsx', 'forms/Switch.jsx',
    'display/Card.jsx', 'display/Badge.jsx', 'display/Tag.jsx', 'display/Metric.jsx',
    'feedback/Alert.jsx', 'feedback/Tooltip.jsx',
    'content/Tabs.jsx', 'content/Accordion.jsx', 'content/CodeBlock.jsx',
    'dataviz/NetworkMap.jsx', 'dataviz/Globe.jsx',
    'marketing/Ticker.jsx', 'marketing/Testimonial.jsx', 'marketing/TierCard.jsx',
  ];

  function findNS() {
    var keys = Object.keys(window);
    for (var i = 0; i < keys.length; i++) {
      try {
        var v = window[keys[i]];
        if (v && typeof v === 'object' && typeof v.Button === 'function' && typeof v.NetworkMap === 'function') return v;
      } catch (e) {}
    }
    return null;
  }

  function tryBundle() {
    return new Promise(function (resolve) {
      var s = document.createElement('script');
      s.src = base + '_ds' + '_bundle.js';
      s.onload = function () { resolve(findNS()); };
      s.onerror = function () { resolve(null); };
      document.head.appendChild(s);
    });
  }

  function compileSources() {
    var ns = {};
    return Promise.all(FILES.map(function (f) {
      return fetch(base + 'components/' + f).then(function (r) { return r.text(); }).then(function (src) {
        var names = [];
        src.replace(/export function (\w+)/g, function (m, n) { names.push(n); return m; });
        var body = src.replace(/^import[^\n]*$/gm, '').replace(/export function/g, 'function');
        var code = Babel.transform(body, {
          presets: [['react', { runtime: 'classic', pragma: 'React.createElement', pragmaFrag: 'React.Fragment' }]],
        }).code;
        var make = new Function('React', 'useState', 'useEffect', 'useRef', code + '\nreturn { ' + names.join(', ') + ' };');
        Object.assign(ns, make(React, React.useState, React.useEffect, React.useRef));
      });
    })).then(function () { return ns; });
  }

  window.__dsNS = tryBundle().then(function (ns) { return ns || compileSources(); });

  /* Boot determinístico: transforma e executa os blocos <script type="text/babel-classic">
     com o runtime clássico do JSX (o scan automático do Babel standalone injeta imports
     do runtime automático, que quebram fora de módulos ES). */
  function boot() {
    var scripts = document.querySelectorAll('script[type="text/babel-classic"]');
    Array.prototype.forEach.call(scripts, function (s) {
      var code = Babel.transform(s.textContent, {
        presets: [[Babel.availablePresets.react, { runtime: 'classic', pragma: 'React.createElement', pragmaFrag: 'React.Fragment' }]],
      }).code;
      new Function(code)();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
