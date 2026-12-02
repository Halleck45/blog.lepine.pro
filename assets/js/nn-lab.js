/*
 * nn-lab: interactive pieces for the neural network article.
 *
 *   <div data-nn="manual"></div>                    sliders, the reader plays the neuron
 *   <div data-nn="training" data-set="corner" data-max="30"></div>   animated perceptron training
 *   <div data-nn="descent"></div>                   one weight, the error curve, a ball rolling down
 *   <div data-nn="network"></div>                   hidden-layer playground
 *   <div data-nn="result" data-cell="train"></div>  line learned by a Python cell (reads w1, w2, bias, files)
 *   <div data-nn="result" data-cell="net" data-kind="grid" data-files="all_mails"></div>
 *                                                   surface learned by a Python cell (calls predict(c, m))
 *   <div data-nn="samples" data-src="/assets/data/digits.csv"></div>   a few digits from the dataset
 *   <div data-nn="draw" data-weights="/assets/data/digits-net.json"></div>   draw a digit, read by a network trained ahead of time
 *   <div data-nn="draw" data-cell="digits"></div>   same pad, read by the network the Python cell just trained
 *   <div class="nn-py" data-id="train" data-files="/assets/data/digits.csv"><textarea>...</textarea></div>
 *                                                   runnable Python (Pyodide, lazy-loaded)
 */
(function () {
  'use strict';

  var PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
  var STEP = 0.1;
  // (links, words in capitals, is spam). Same lists as in the article's Python cells.
  var SETS = {
    line: [
      [7, 10, 1], [8, 8, 1], [8, 10, 1], [4, 10, 1], [10, 4, 1],
      [2, 3, 0], [9, 10, 1], [5, 0, 0], [3, 4, 0], [9, 5, 1],
      [10, 7, 1], [1, 0, 0], [5, 3, 0], [6, 2, 0], [10, 9, 1],
      [10, 0, 0], [10, 5, 1], [1, 1, 0], [7, 1, 0], [5, 6, 1]
    ],
    corner: [
      [3, 9, 0], [8, 2, 0], [7, 10, 1], [9, 1, 0], [9, 0, 0], [7, 4, 0], [8, 3, 0], [3, 7, 0],
      [8, 8, 1], [7, 6, 1], [10, 2, 0], [3, 10, 0], [2, 8, 0], [6, 0, 0], [10, 1, 0], [2, 9, 0],
      [0, 4, 0], [4, 7, 0], [9, 6, 1], [6, 6, 1], [9, 7, 1], [3, 4, 0], [6, 10, 1], [4, 6, 0],
      [8, 6, 1], [8, 9, 1], [6, 9, 1], [10, 0, 0], [4, 9, 0], [9, 9, 1], [1, 10, 0], [9, 4, 0],
      [10, 7, 1], [1, 6, 0], [6, 1, 0], [0, 9, 0], [4, 8, 0], [0, 3, 0], [4, 2, 0], [7, 8, 1]
    ]
  };
  // Two extra shapes for the playground, generated once with a fixed seed.
  (function () {
    var seed = 7;
    function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
    var island = [], checker = [];
    while (island.length < 60) {
      var x = Math.round(rnd() * 100) / 10, y = Math.round(rnd() * 100) / 10;
      var d = Math.sqrt((x - 5) * (x - 5) + (y - 5) * (y - 5));
      if (Math.abs(d - 3) > 0.6) island.push([x, y, d < 3 ? 1 : 0]);
    }
    while (checker.length < 60) {
      var a = Math.round(rnd() * 100) / 10, b = Math.round(rnd() * 100) / 10;
      if (Math.abs(a - 5) > 0.7 && Math.abs(b - 5) > 0.7) checker.push([a, b, (a > 5) !== (b > 5) ? 1 : 0]);
    }
    SETS.island = island;
    SETS.checker = checker;
  })();

  var EN = document.documentElement.lang === 'en';
  var T = EN ? {
    x: 'links', y: 'words in capitals',
    bug: 'spam', ok: 'not spam', zone: 'the neuron says spam', zoneNet: 'the network says spam',
    wC: 'weight of links', wM: 'weight of capitals', bias: 'bias',
    scoreLabel: 'emails classified correctly',
    perfect: 'Twenty out of twenty. Every email is on the right side.',
    hint: 'Hover or tap an email to see the calculation.',
    predBug: 'spam', predOk: 'not spam', right: 'correct', wrong: 'wrong',
    complexity: 'links', changes: 'capitals',
    train: 'Train', pause: 'Pause', one: 'Next mistake', reset: 'Start over',
    pass: 'Pass', errorsPerPass: 'Errors per pass',
    idle: 'All three knobs start at zero.',
    stepOk: 'right answer, nothing moves.',
    stepUp: 'it let a spam through: all three knobs go up.',
    stepDown: 'false alarm: all three knobs go down.',
    done: function (n) { return 'Pass ' + n + ': zero errors. The neuron stopped on its own.'; },
    gaveUp: function (n) { return n + ' passes and still errors. It will never get there: no straight line separates these emails.'; },
    file: 'Email',
    run: 'Run', running: 'Running…', restore: 'Restore',
    walk: 'Explain line by line', walkNext: 'Next', walkPrev: 'Back', walkDone: 'Done', walkClose: 'Close',
    blankAsk: 'What goes in the highlighted blank?', blankOf: function (i, n) { return 'Blank ' + i + ' of ' + n; },
    blankNo: 'Not this one.', blankReveal: 'Show me the answer', blankWin: 'All filled in. This code is yours now: run it, change it.',
    loading: 'Python is loading in your browser. It takes a few seconds, once.', loadingBtn: 'Loading Python…',
    crashed: 'Something went wrong while running this cell:',
    noOutput: '(no output)',
    prevFailed: 'An earlier cell failed, fix it first.',
    netFail: 'Python could not be loaded. Check your connection and try again.',
    shortcut: 'Ctrl + Enter',
    learned: 'What your code just learned',
    notRun: 'Run the cell above: what your code learned shows up here.',
    dWeight: 'weight of capitals', dError: 'error', dStep: 'One step', dRoll: 'Let it roll',
    dSize: 'Step size', dSmall: 'tiny', dGood: 'right', dBig: 'too big',
    dInfo: function (w, e, n) { return 'weight ' + w + ' · error ' + e + ' · ' + n + ' steps'; },
    nHidden: 'Hidden neurons', nData: 'Data', nCorner: 'the corner', nIsland: 'an island', nChecker: 'a checkerboard',
    nNew: 'New draw',
    nFolds: 'Each dashed line is the fold of one hidden neuron.',
    nIn1: 'links', nIn2: 'capitals', nOut: 'spam?',
    drawHere: 'Draw a digit', clear: 'Clear', sees: 'What it receives: your drawing, shrunk to 64 numbers.',
    needTrain: 'Your network is not trained yet.', trainNow: 'Train it',
    sure: function (p) { return p + ' % sure'; }, yours: 'your network answers',
    samplesFail: 'The digits could not be loaded.'
  } : {
    x: 'liens', y: 'mots en majuscules',
    bug: 'spam', ok: 'pas un spam', zone: 'le neurone classe en spam', zoneNet: 'le réseau classe en spam',
    wC: 'poids des liens', wM: 'poids des majuscules', bias: 'biais',
    scoreLabel: 'mails bien classés',
    perfect: 'Vingt sur vingt. Tous les mails sont du bon côté.',
    hint: 'Survolez ou touchez un mail pour voir le calcul.',
    predBug: 'spam', predOk: 'pas un spam', right: 'juste', wrong: 'faux',
    complexity: 'liens', changes: 'majuscules',
    train: 'Entraîner', pause: 'Pause', one: 'Erreur suivante', reset: 'Recommencer',
    pass: 'Passe', errorsPerPass: 'Erreurs par passe',
    idle: 'Les trois boutons partent de zéro.',
    stepOk: 'bonne réponse, rien ne bouge.',
    stepUp: 'il a laissé passer un spam : les trois boutons montent.',
    stepDown: 'fausse alerte : les trois boutons descendent.',
    done: function (n) { return 'Passe ' + n + ' : zéro erreur. Le neurone s’est arrêté tout seul.'; },
    gaveUp: function (n) { return n + ' passes, et toujours des erreurs. Il n’y arrivera jamais : aucune droite ne sépare ces mails.'; },
    file: 'Mail',
    run: 'Exécuter', running: 'Exécution…', restore: 'Restaurer',
    walk: 'Expliquer ligne par ligne', walkNext: 'Suivant', walkPrev: 'Précédent', walkDone: 'Terminer', walkClose: 'Fermer',
    blankAsk: 'Que faut-il mettre dans le trou surligné ?', blankOf: function (i, n) { return 'Trou ' + i + ' sur ' + n; },
    blankNo: 'Pas celui-là.', blankReveal: 'Voir la solution', blankWin: 'Complet. Ce code est le vôtre : exécutez-le, modifiez-le.',
    loading: 'Python se charge dans votre navigateur. Quelques secondes, une seule fois.', loadingBtn: 'Chargement de Python…',
    crashed: 'Un problème est survenu pendant l’exécution :',
    noOutput: '(aucune sortie)',
    prevFailed: 'Une cellule précédente a échoué, corrigez-la d’abord.',
    netFail: 'Impossible de charger Python. Vérifiez votre connexion et réessayez.',
    shortcut: 'Ctrl + Entrée',
    learned: 'Ce que votre code vient d’apprendre',
    notRun: 'Exécutez la cellule ci-dessus : ce que votre code a appris s’affichera ici.',
    dWeight: 'poids des majuscules', dError: 'erreur', dStep: 'Un pas', dRoll: 'Laisser rouler',
    dSize: 'Taille du pas', dSmall: 'minuscule', dGood: 'correcte', dBig: 'trop grande',
    dInfo: function (w, e, n) { return 'poids ' + w + ' · erreur ' + e + ' · ' + n + ' pas'; },
    nHidden: 'Neurones cachés', nData: 'Données', nCorner: 'le coin', nIsland: 'un îlot', nChecker: 'un damier',
    nNew: 'Nouveau tirage',
    nFolds: 'Chaque trait pointillé est le pli d’un neurone caché.',
    nIn1: 'liens', nIn2: 'majuscules', nOut: 'spam ?',
    drawHere: 'Dessinez un chiffre', clear: 'Effacer', sees: 'Ce qu’il reçoit : votre dessin, réduit à 64 nombres.',
    needTrain: 'Votre réseau n’est pas encore entraîné.', trainNow: 'L’entraîner',
    sure: function (p) { return 'sûr à ' + p + ' %'; }, yours: 'c’est votre réseau qui répond',
    samplesFail: 'Impossible de charger les chiffres.'
  };

  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- helpers ---------- */

  var NS = 'http://www.w3.org/2000/svg';
  function svg(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function el(tag, cls, parent, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function button(cls, parent, text) {
    var b = el('button', 'nn-btn' + (cls ? ' ' + cls : ''), parent, text);
    b.type = 'button';
    return b;
  }
  function fmt(n, d) {
    var s = (Math.round(n * 100) / 100).toFixed(d == null ? 2 : d);
    if (parseFloat(s) === 0) s = s.replace('-', '');
    return s.replace('-', '−');
  }
  function predict(m, f) { return f[0] * m.w1 + f[1] * m.w2 + m.b > 0 ? 1 : 0; }
  function sigmoid(x) { return 1 / (1 + Math.exp(-x)); }

  /* ---------- scatter plot with a decision zone ---------- */

  function createPlot(host, onSelect) {
    var S = 360, L = 46, R = 10, TOP = 10, B = 42, lo = -0.7, hi = 10.7;
    function X(v) { return L + (v - lo) / (hi - lo) * (S - L - R); }
    function Y(v) { return S - B - (v - lo) / (hi - lo) * (S - TOP - B); }

    var root = svg('svg', { viewBox: '0 0 ' + S + ' ' + S, class: 'nn-plot', role: 'img' }, host);
    var box = { x: X(lo), y: Y(hi), width: X(hi) - X(lo), height: Y(lo) - Y(hi) };
    svg('rect', { x: box.x, y: box.y, width: box.width, height: box.height, class: 'nn-plot-bg' }, root);
    var zone = svg('polygon', { class: 'nn-zone' }, root);
    var heat = svg('image', { x: box.x, y: box.y, width: box.width, height: box.height, preserveAspectRatio: 'none' }, root);
    heat.style.display = 'none';
    [0, 5, 10].forEach(function (t) {
      svg('line', { x1: X(t), x2: X(t), y1: Y(lo), y2: Y(hi), class: 'nn-grid' }, root);
      svg('line', { x1: X(lo), x2: X(hi), y1: Y(t), y2: Y(t), class: 'nn-grid' }, root);
      svg('text', { x: X(t), y: Y(lo) + 15, class: 'nn-tick', 'text-anchor': 'middle' }, root).textContent = t;
      svg('text', { x: X(lo) - 7, y: Y(t) + 4, class: 'nn-tick', 'text-anchor': 'end' }, root).textContent = t;
    });
    svg('text', { x: X(5), y: S - 6, class: 'nn-axis', 'text-anchor': 'middle' }, root).textContent = T.x + ' →';
    svg('text', { x: 13, y: Y(5), class: 'nn-axis', 'text-anchor': 'middle', transform: 'rotate(-90 13 ' + Y(5) + ')' }, root).textContent = T.y + ' →';
    var folds = svg('g', {}, root);
    var line = svg('line', { class: 'nn-line' }, root);
    line.style.display = 'none';
    var layer = svg('g', {}, root);

    var files = [], nodes = [], selected = -1;
    var cv = document.createElement('canvas'), N = 56;
    cv.width = cv.height = N;
    var ctx = cv.getContext('2d'), img = ctx.createImageData(N, N);

    function setData(data) {
      files = data;
      nodes = [];
      while (layer.firstChild) layer.removeChild(layer.firstChild);
      files.forEach(function (f, i) {
        var g = svg('g', { class: 'nn-pt ' + (f[2] ? 'is-bug' : 'is-ok'), transform: 'translate(' + X(f[0]) + ' ' + Y(f[1]) + ')' }, layer);
        svg('circle', { r: 13, class: 'nn-pt-ring' }, g);
        if (f[2]) svg('rect', { x: -5.5, y: -5.5, width: 11, height: 11, transform: 'rotate(45)', class: 'nn-pt-shape' }, g);
        else svg('circle', { r: 6, class: 'nn-pt-shape' }, g);
        svg('circle', { r: 14, class: 'nn-pt-hit' }, g);
        if (onSelect) {
          g.addEventListener('pointerenter', function () { onSelect(i); });
          g.addEventListener('click', function () { onSelect(i); });
        }
        nodes.push(g);
      });
    }

    // Segment of the line a*x + b*y + c = 0 inside the plotting square, and the polygon where it is positive.
    function clip(a, b, c) {
      var sq = [[lo, lo], [hi, lo], [hi, hi], [lo, hi]], poly = [], cut = [];
      for (var i = 0; i < 4; i++) {
        var p = sq[i], q = sq[(i + 1) % 4], fp = a * p[0] + b * p[1] + c, fq = a * q[0] + b * q[1] + c;
        if (fp > 0) poly.push(p);
        if ((fp > 0) !== (fq > 0)) {
          var t = fp / (fp - fq), m = [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])];
          poly.push(m); cut.push(m);
        }
      }
      return { poly: poly, cut: cut };
    }
    function place(node, cut) {
      node.setAttribute('x1', X(cut[0][0])); node.setAttribute('y1', Y(cut[0][1]));
      node.setAttribute('x2', X(cut[1][0])); node.setAttribute('y2', Y(cut[1][1]));
    }
    function mark(fn) {
      var good = 0;
      files.forEach(function (file, i) {
        var okay = fn(file) === file[2];
        if (okay) good++;
        nodes[i].classList.toggle('is-wrong', !okay);
      });
      return good;
    }

    function setModel(m) {
      var c = clip(m.w1, m.w2, m.b);
      zone.setAttribute('points', c.poly.map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' '));
      if (c.cut.length === 2) { place(line, c.cut); line.style.display = ''; }
      else line.style.display = 'none';
      return mark(function (f) { return predict(m, f); });
    }

    // Paint a probability surface: fn(x, y) in [0, 1]. Blue below 0.5, pink above.
    function setSurface(fn) {
      zone.setAttribute('points', '');
      line.style.display = 'none';
      for (var j = 0; j < N; j++) {
        for (var i = 0; i < N; i++) {
          var p = fn(lo + (i + 0.5) / N * (hi - lo), hi - (j + 0.5) / N * (hi - lo));
          var t = Math.min(1, Math.abs(p - 0.5) * 2.4), k = (j * N + i) * 4;
          var c0 = p > 0.5 ? [255, 176, 32] : [77, 163, 255], a = t * (p > 0.5 ? 0.42 : 0.2);
          img.data[k] = 14 + (c0[0] - 14) * a;
          img.data[k + 1] = 16 + (c0[1] - 16) * a;
          img.data[k + 2] = 22 + (c0[2] - 22) * a;
          img.data[k + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      heat.setAttribute('href', cv.toDataURL());
      heat.style.display = '';
      return mark(function (f) { return fn(f[0], f[1]) > 0.5 ? 1 : 0; });
    }

    function setFolds(list) {
      while (folds.firstChild) folds.removeChild(folds.firstChild);
      list.forEach(function (f) {
        var c = clip(f[0], f[1], f[2]);
        if (c.cut.length === 2) place(svg('line', { class: 'nn-fold' }, folds), c.cut);
      });
    }

    function select(i) {
      if (nodes[selected]) nodes[selected].classList.remove('is-selected');
      selected = i;
      if (nodes[i]) nodes[i].classList.add('is-selected');
    }

    return { setData: setData, setModel: setModel, setSurface: setSurface, setFolds: setFolds, select: select };
  }

  function legend(parent, zoneLabel) {
    var l = el('div', 'nn-legend', parent);
    l.innerHTML =
      '<span><i class="nn-key nn-key-bug"></i>' + T.bug + '</span>' +
      '<span><i class="nn-key nn-key-ok"></i>' + T.ok + '</span>' +
      '<span><i class="nn-key nn-key-zone"></i>' + (zoneLabel || T.zone) + '</span>';
  }

  // "8 × 0.50 + 9 × 0.50 − 6.00 = 2.50 > 0 → bug"
  function calcHTML(m, f) {
    var score = f[0] * m.w1 + f[1] * m.w2 + m.b, p = score > 0 ? 1 : 0, okay = p === f[2];
    return '<span class="nn-calc-file">' + T.complexity + ' <b>' + f[0] + '</b>, ' + T.changes + ' <b>' + f[1] + '</b>, ' +
      (f[2] ? T.bug : T.ok) + '</span>' +
      '<span class="nn-calc-line">' + f[0] + ' × <b class="nn-c1">' + fmt(m.w1) + '</b> + ' + f[1] + ' × <b class="nn-c2">' + fmt(m.w2) +
      '</b> ' + (m.b < 0 ? '−' : '+') + ' <b class="nn-c3">' + fmt(Math.abs(m.b)) + '</b> = <b>' + fmt(score) + '</b> ' + (score > 0 ? '&gt; 0' : '≤ 0') + '</span>' +
      '<span class="nn-verdict ' + (okay ? 'is-right' : 'is-wrong') + '">→ ' + (p ? T.predBug : T.predOk) + ' · ' + (okay ? T.right : T.wrong) + '</span>';
  }

  function twoColumns(host) {
    var grid = el('div', 'nn-grid2', host);
    return { left: el('div', 'nn-col-plot', grid), right: el('div', 'nn-col-side', grid), grid: grid };
  }
  function setScore(node, n, total, label, perfect) {
    node.innerHTML = '<b>' + n + '</b><span> / ' + total + '</span><small>' + label + '</small>';
    node.classList.toggle('is-perfect', !!perfect);
  }
  function readoutHTML(m) {
    return 'w1 <b>' + fmt(m.w1) + '</b> &nbsp; w2 <b>' + fmt(m.w2) + '</b> &nbsp; ' + T.bias + ' <b>' + fmt(m.b) + '</b>';
  }

  /* ---------- widget: the reader plays the neuron ---------- */

  function manual(host) {
    host.classList.add('nn-stage');
    var files = SETS.line, m = { w1: 1, w2: 0, b: -5 }, current = 3;
    var col = twoColumns(host);
    var plot = createPlot(col.left, function (i) { current = i; render(); });
    plot.setData(files);
    legend(col.left);

    var score = el('div', 'nn-score', col.right);
    var sliders = el('div', 'nn-sliders', col.right);
    function slider(label, key, min, max, step, cls) {
      var row = el('label', 'nn-slider', sliders);
      var head = el('span', 'nn-slider-head', row);
      el('span', null, head, label);
      var val = el('b', cls, head);
      var input = el('input', null, row);
      input.type = 'range'; input.min = min; input.max = max; input.step = step; input.value = m[key];
      input.addEventListener('input', function () { m[key] = parseFloat(input.value); render(); });
      return function () { val.textContent = fmt(m[key]); };
    }
    var refresh = [
      slider(T.wC, 'w1', -1, 1, 0.05, 'nn-c1'),
      slider(T.wM, 'w2', -1, 1, 0.05, 'nn-c2'),
      slider(T.bias, 'b', -10, 10, 0.1, 'nn-c3')
    ];
    var calc = el('div', 'nn-calc', col.right);
    el('p', 'nn-hint', col.right, T.hint);
    var cheer = el('p', 'nn-cheer', host, T.perfect);

    function render() {
      refresh.forEach(function (f) { f(); });
      var good = plot.setModel(m);
      plot.select(current);
      setScore(score, good, files.length, T.scoreLabel, good === files.length);
      cheer.classList.toggle('is-on', good === files.length);
      calc.innerHTML = calcHTML(m, files[current]);
    }
    render();
  }

  /* ---------- widget: animated perceptron training ---------- */

  function training(host) {
    host.classList.add('nn-stage');
    var files = SETS[host.getAttribute('data-set')] || SETS.line;
    var maxPass = parseInt(host.getAttribute('data-max'), 10) || 200;
    var col = twoColumns(host);
    var plot = createPlot(col.left);
    plot.setData(files);
    legend(col.left);

    var score = el('div', 'nn-score', col.right);
    var readout = el('div', 'nn-readout', col.right);
    var log = el('div', 'nn-calc nn-log', col.right);
    el('div', 'nn-bars-title', col.right, T.errorsPerPass);
    var bars = el('div', 'nn-bars', col.right);

    var controls = el('div', 'nn-controls', host);
    var bPlay = button('nn-btn-primary', controls, T.train);
    var bStep = button('', controls, T.one);
    var bReset = button('nn-btn-ghost', controls, T.reset);

    var s, timer = null, anim = null, shown;

    function reset() {
      stop();
      s = { w1: 0, w2: 0, b: 0, pass: 1, i: 0, errs: 0, done: false, perfect: false };
      shown = { w1: 0, w2: 0, b: 0 };
      bars.innerHTML = '';
      log.textContent = T.idle;
      plot.select(-1);
      draw(shown);
      bPlay.disabled = bStep.disabled = false;
    }

    function draw(m) {
      var good = plot.setModel(m);
      readout.innerHTML = readoutHTML(m);
      setScore(score, good, files.length, T.scoreLabel, s.perfect);
    }

    function glide(to) {
      if (anim) cancelAnimationFrame(anim);
      if (reducedMotion) { shown = to; draw(to); return; }
      var from = shown, t0 = performance.now();
      (function frame(now) {
        var k = Math.min(1, (now - t0) / 260), e = k * (2 - k);
        shown = { w1: from.w1 + (to.w1 - from.w1) * e, w2: from.w2 + (to.w2 - from.w2) * e, b: from.b + (to.b - from.b) * e };
        draw(shown);
        if (k < 1) anim = requestAnimationFrame(frame);
      })(t0);
    }

    function bar(count) {
      var b = el('div', 'nn-bar' + (count === 0 ? ' is-zero' : ''), bars);
      el('i', null, b).style.height = Math.max(4, count / files.length * 100) + '%';
      el('span', null, b, count);
      bars.classList.toggle('is-dense', bars.children.length > 14);
    }

    function finish(perfect, text) {
      s.done = true; s.perfect = perfect;
      stop();
      if (anim) cancelAnimationFrame(anim);
      bPlay.disabled = bStep.disabled = true;
      plot.select(-1);
      log.innerHTML = '<span class="nn-verdict ' + (perfect ? 'is-right' : 'is-wrong') + '">' + text + '</span>';
      shown = { w1: s.w1, w2: s.w2, b: s.b };
      draw(shown);
    }

    // One file: predict, compare, nudge. Returns true when the neuron was wrong.
    function step() {
      if (s.done) return false;
      var f = files[s.i], err = f[2] - predict(s, f);
      plot.select(s.i);
      log.innerHTML = '<span class="nn-calc-file">' + T.pass + ' ' + s.pass + ' · ' + T.file.toLowerCase() + ' ' + (s.i + 1) + ' / ' + files.length +
        ' (' + T.complexity + ' <b>' + f[0] + '</b>, ' + T.changes + ' <b>' + f[1] + '</b>)</span>' +
        '<span class="nn-verdict ' + (err ? 'is-wrong' : 'is-right') + '">' + (err === 0 ? T.stepOk : err > 0 ? T.stepUp : T.stepDown) + '</span>';
      if (err) {
        s.w1 += STEP * err * f[0]; s.w2 += STEP * err * f[1]; s.b += STEP * err;
        s.errs++;
        glide({ w1: s.w1, w2: s.w2, b: s.b });
      }
      if (++s.i === files.length) {
        bar(s.errs);
        if (s.errs === 0) finish(true, T.done(s.pass));
        else if (s.pass >= maxPass) finish(false, T.gaveUp(s.pass));
        else { s.pass++; s.i = 0; s.errs = 0; }
      }
      return err !== 0;
    }

    function stop() { clearTimeout(timer); timer = null; bPlay.textContent = T.train; }
    function loop() {
      var moved = step();
      if (s.done) return;
      // Long runs speed up after the first passes, so nobody waits a minute to see a failure.
      var slow = s.pass <= (maxPass < 200 ? 1 : 3);
      timer = setTimeout(loop, moved ? (slow ? 430 : 14) : (slow ? 80 : 3));
    }
    bPlay.addEventListener('click', function () {
      if (timer) { stop(); return; }
      bPlay.textContent = T.pause;
      loop();
    });
    // Jump straight to the next mail the neuron gets wrong: every click shows a correction.
    bStep.addEventListener('click', function () { stop(); while (!s.done && !step()) { /* skip right answers */ } });
    bReset.addEventListener('click', reset);
    reset();
  }

  /* ---------- widget: one weight, the error curve, a ball ---------- */

  function descent(host) {
    host.classList.add('nn-stage');
    var files = SETS.line, W1 = 0.5, B = -7.7, lo = -1, hi = 5.5;
    // Mean penalty over the files for a neuron that answers with a confidence (cross-entropy).
    function loss(w) {
      var sum = 0;
      files.forEach(function (f) {
        var p = sigmoid(f[0] * W1 + f[1] * w + B);
        sum -= Math.log(Math.max(1e-9, f[2] ? p : 1 - p));
      });
      return sum / files.length;
    }
    // Slope measured the naive way: nudge the weight, look at the error again.
    function slope(w) { return (loss(w + 0.001) - loss(w - 0.001)) / 0.002; }

    var W = 640, H = 250, L = 46, R = 14, TOP = 14, BT = 40, top = loss(lo) * 1.05;
    function X(w) { return L + (w - lo) / (hi - lo) * (W - L - R); }
    function Y(e) { return H - BT - Math.min(e, top) / top * (H - TOP - BT); }
    var root = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'nn-plot', role: 'img' }, host);
    svg('rect', { x: L, y: TOP, width: W - L - R, height: H - TOP - BT, class: 'nn-descent-bg' }, root);
    var d = '';
    for (var i = 0; i <= 160; i++) {
      var w = lo + (hi - lo) * i / 160;
      d += (i ? 'L' : 'M') + X(w).toFixed(1) + ' ' + Y(loss(w)).toFixed(1);
    }
    svg('path', { d: d, class: 'nn-curve' }, root);
    [-1, 0, 1, 2, 3, 4, 5].forEach(function (t) {
      svg('text', { x: X(t), y: H - BT + 16, class: 'nn-tick', 'text-anchor': 'middle' }, root).textContent = t;
    });
    svg('text', { x: X((lo + hi) / 2), y: H - 6, class: 'nn-axis', 'text-anchor': 'middle' }, root).textContent = T.dWeight + ' →';
    svg('text', { x: 14, y: (TOP + H - BT) / 2, class: 'nn-axis', 'text-anchor': 'middle', transform: 'rotate(-90 14 ' + (TOP + H - BT) / 2 + ')' }, root).textContent = T.dError + ' →';
    var trail = svg('polyline', { class: 'nn-trail' }, root);
    var ball = svg('circle', { r: 9, class: 'nn-ball' }, root);

    var info = el('div', 'nn-readout', host);
    var controls = el('div', 'nn-controls', host);
    var bStep = button('nn-btn-primary', controls, T.dStep);
    var bRoll = button('', controls, T.dRoll);
    var bReset = button('nn-btn-ghost', controls, T.reset);
    var sizes = el('div', 'nn-seg', host);
    el('span', 'nn-seg-label', sizes, T.dSize);
    // The second derivative at the bottom tells which step sizes creep, converge or bounce.
    var bottom = 1.2;
    for (var k = 0; k < 200; k++) bottom -= 0.5 * slope(bottom);
    var curv = (slope(bottom + 0.01) - slope(bottom - 0.01)) / 0.02;
    var rates = [0.015 / curv, 0.25 / curv, 2.06 / curv], rate = rates[1], segs = [];
    [T.dSmall, T.dGood, T.dBig].forEach(function (label, idx) {
      var b = button('nn-seg-btn' + (idx === 1 ? ' is-on' : ''), sizes, label);
      b.addEventListener('click', function () {
        rate = rates[idx];
        segs.forEach(function (o) { o.classList.toggle('is-on', o === b); });
        reset();
      });
      segs.push(b);
    });

    var wNow, steps, pts, timer = null;
    function render() {
      ball.setAttribute('cx', X(wNow)); ball.setAttribute('cy', Y(loss(wNow)));
      trail.setAttribute('points', pts.join(' '));
      info.textContent = T.dInfo(fmt(wNow), fmt(loss(wNow)), steps);
    }
    function reset() {
      clearInterval(timer); timer = null; bRoll.textContent = T.dRoll;
      wNow = -0.7; steps = 0; pts = [X(wNow) + ',' + Y(loss(wNow))];
      render();
    }
    function step() {
      wNow = Math.max(lo, Math.min(hi, wNow - rate * slope(wNow)));
      steps++;
      pts.push(X(wNow) + ',' + Y(loss(wNow)));
      if (pts.length > 60) pts.shift();
      render();
    }
    bStep.addEventListener('click', step);
    bRoll.addEventListener('click', function () {
      if (timer) { clearInterval(timer); timer = null; bRoll.textContent = T.dRoll; return; }
      bRoll.textContent = T.pause;
      var left = 60;
      timer = setInterval(function () {
        step();
        if (--left === 0) { clearInterval(timer); timer = null; bRoll.textContent = T.dRoll; }
      }, 140);
    });
    bReset.addEventListener('click', reset);
    reset();
  }

  /* ---------- widget: hidden-layer playground ---------- */

  function network(host) {
    host.classList.add('nn-stage');
    var col = twoColumns(host);
    var plot = createPlot(col.left);
    legend(col.left, T.zoneNet);

    var info = el('div', 'nn-score', col.right);
    var diagram = svg('svg', { viewBox: '0 0 300 190', class: 'nn-diagram', role: 'img' }, col.right);
    el('p', 'nn-hint', col.right, T.nFolds);

    function choice(label, options, initial, onPick) {
      var seg = el('div', 'nn-seg', col.right), all = [];
      el('span', 'nn-seg-label', seg, label);
      options.forEach(function (o) {
        var b = button('nn-seg-btn' + (o[0] === initial ? ' is-on' : ''), seg, o[1]);
        b.addEventListener('click', function () {
          all.forEach(function (x) { x.classList.toggle('is-on', x === b); });
          onPick(o[0]);
        });
        all.push(b);
      });
    }
    var H = 4, setName = 'corner', files, net, pass, timer = null;
    choice(T.nHidden, [[1, '1'], [2, '2'], [4, '4'], [8, '8'], [16, '16']], H, function (v) { H = v; reset(); });
    choice(T.nData, [['corner', T.nCorner], ['island', T.nIsland], ['checker', T.nChecker]], setName, function (v) { setName = v; reset(); });

    var controls = el('div', 'nn-controls', host);
    var bPlay = button('nn-btn-primary', controls, T.train);
    var bReset = button('nn-btn-ghost', controls, T.nNew);

    function forward(x, y) {
      var h = [], s = net.bo;
      for (var j = 0; j < H; j++) {
        h[j] = Math.max(0, x / 10 * net.wh[j][0] + y / 10 * net.wh[j][1] + net.bh[j]);
        s += h[j] * net.wo[j];
      }
      return { h: h, out: sigmoid(s) };
    }
    // Same loop as the article's Python: error, blame for each hidden neuron, then the usual nudge.
    function epoch() {
      var step = 0.3;
      files.forEach(function (f) {
        var r = forward(f[0], f[1]), error = f[2] - r.out;
        for (var j = 0; j < H; j++) {
          var blame = r.h[j] > 0 ? error * net.wo[j] : 0;
          net.wo[j] += step * error * r.h[j];
          net.wh[j][0] += step * blame * f[0] / 10;
          net.wh[j][1] += step * blame * f[1] / 10;
          net.bh[j] += step * blame;
        }
        net.bo += step * error;
      });
      pass++;
    }
    function drawDiagram() {
      while (diagram.firstChild) diagram.removeChild(diagram.firstChild);
      var ins = [[38, 60], [38, 130]], out = [262, 95], hid = [];
      for (var j = 0; j < H; j++) hid.push([150, H === 1 ? 95 : 18 + j * (154 / (H - 1))]);
      function edge(a, b, w) {
        svg('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: w > 0 ? 'nn-edge-pos' : 'nn-edge-neg',
          'stroke-width': Math.min(6, 0.4 + Math.abs(w) * 1.1), 'stroke-opacity': Math.min(1, 0.25 + Math.abs(w) / 3) }, diagram);
      }
      hid.forEach(function (h, j) { edge(ins[0], h, net.wh[j][0]); edge(ins[1], h, net.wh[j][1]); edge(h, out, net.wo[j]); });
      hid.forEach(function (h) { svg('circle', { cx: h[0], cy: h[1], r: H > 8 ? 4.5 : H > 4 ? 7 : 10, class: 'nn-node' }, diagram); });
      ins.concat([out]).forEach(function (p) { svg('circle', { cx: p[0], cy: p[1], r: 10, class: 'nn-node nn-node-io' }, diagram); });
      svg('text', { x: 38, y: 40, class: 'nn-tick', 'text-anchor': 'middle' }, diagram).textContent = T.nIn1;
      svg('text', { x: 38, y: 156, class: 'nn-tick', 'text-anchor': 'middle' }, diagram).textContent = T.nIn2;
      svg('text', { x: 262, y: 75, class: 'nn-tick', 'text-anchor': 'middle' }, diagram).textContent = T.nOut;
    }
    function render() {
      var good = plot.setSurface(function (x, y) { return forward(x, y).out; });
      plot.setFolds(net.wh.map(function (w, j) { return [w[0] / 10, w[1] / 10, net.bh[j]]; }));
      setScore(info, good, files.length, T.scoreLabel + ' · ' + T.pass.toLowerCase() + ' ' + pass, good === files.length);
      drawDiagram();
      return good;
    }
    function stop() { clearInterval(timer); timer = null; bPlay.textContent = T.train; }
    function reset() {
      stop();
      files = SETS[setName];
      plot.setData(files);
      net = { wh: [], bh: [], wo: [], bo: 0 };
      for (var j = 0; j < H; j++) {
        net.wh.push([Math.random() * 2 - 1, Math.random() * 2 - 1]);
        net.bh.push(0.1); net.wo.push(Math.random() * 2 - 1);
      }
      pass = 0;
      render();
    }
    bPlay.addEventListener('click', function () {
      if (timer) { stop(); return; }
      bPlay.textContent = T.pause;
      timer = setInterval(function () {
        // Slow at first so the folds can be seen moving, faster once the shape settles.
        var n = pass < 20 ? 1 : pass < 80 ? 3 : pass < 300 ? 10 : 30;
        for (var i = 0; i < n; i++) epoch();
        render();
        if (pass >= 2000) stop();
      }, 70);
    });
    bReset.addEventListener('click', reset);
    reset();
  }

  /* ---------- runnable Python cells ---------- */

  var pyReady = null, cells = [], cellsById = {}, pyRef = null, queue = Promise.resolve();
  // Cells share one interpreter and one stdout: run them strictly one after the other.
  function enqueue(job) {
    var p = queue.then(job, job);
    queue = p.catch(function () {});
    return p;
  }

  function loadPy() {
    if (!pyReady) {
      pyReady = new Promise(function (resolve, reject) {
        var sc = document.createElement('script');
        sc.src = PYODIDE + 'pyodide.js';
        sc.onload = function () { window.loadPyodide({ indexURL: PYODIDE }).then(resolve, reject); };
        sc.onerror = function () { reject(new Error('network')); };
        document.head.appendChild(sc);
      }).then(function (py) { pyRef = py; return py; });
      pyReady.catch(function () { pyReady = null; });
    }
    return pyReady;
  }

  function highlight(code) {
    if (window.hljs) {
      try { return window.hljs.highlight(code, { language: 'python' }).value; } catch (e) { /* fall through */ }
    }
    return code.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  }

  function pyCell(host) {
    var source = host.querySelector('textarea');
    // Optional line-by-line tour: <ol class="nn-walk"><li data-from="text on the first line" data-to="text on the last">…</li></ol>
    var tour = [].map.call(host.querySelectorAll('.nn-walk li'), function (li) {
      return { from: li.getAttribute('data-from'), to: li.getAttribute('data-to'), html: li.innerHTML };
    });
    // Optional blanks: «answer|wrong choice~why it is wrong|another~why» anywhere in the code.
    var blanks = [];
    var template = source.value.replace(/^\n+|\s+$/g, '').replace(/«([^»]*)»/g, function (_, body) {
      // A part that starts with "?" is the question asked for this blank, in plain words.
      var question = '', options = [];
      body.split('|').forEach(function (o) {
        if (o.charAt(0) === '?') { question = o.slice(1); return; }
        var parts = o.split('~');
        options.push({ text: parts[0], why: parts[1] || '' });
      });
      var answer = options[0].text, shift = (blanks.length * 2 + 1) % options.length;
      blanks.push({ answer: answer, question: question, options: options.slice(shift).concat(options.slice(0, shift)), done: false });
      return 'NNBLANK' + (blanks.length - 1) + 'X';
    });
    var original = template.replace(/NNBLANK(\d+)X/g, function (_, i) { return blanks[i].answer; });
    host.innerHTML = '';

    var editor = el('div', 'nn-editor', host);
    var inner = el('div', 'nn-editor-inner', editor);
    var pre = el('pre', 'nn-code', inner);
    var area = el('textarea', 'nn-code nn-input', inner);
    area.spellcheck = false;
    area.setAttribute('autocapitalize', 'off');
    area.setAttribute('autocomplete', 'off');
    area.setAttribute('aria-label', 'Python');
    area.value = original;

    var panel = el('div', 'nn-panel', host);
    panel.hidden = true;
    var bar = el('div', 'nn-pybar', host);
    var run = button('nn-btn-primary', bar, '▶ ' + T.run);
    el('span', 'nn-shortcut', bar, T.shortcut);
    var bTour = tour.length ? button('nn-btn-tour', bar, T.walk) : null;
    var restore = button('nn-btn-ghost', bar, T.restore);
    var out = el('pre', 'nn-out', host);
    out.hidden = true;

    var cell = {
      id: host.getAttribute('data-id'), lastRun: null, show: show, go: go,
      files: (host.getAttribute('data-files') || '').split(',').filter(Boolean),
      code: function () { return area.value; }
    };
    cells.push(cell);
    cellsById[cell.id] = cell;

    function paint() { pre.innerHTML = highlight(area.value) + '\n'; restore.hidden = area.value === original; }
    function show(text, kind) {
      out.hidden = false;
      out.className = 'nn-out' + (kind ? ' is-' + kind : '');
      out.textContent = text;
    }

    area.addEventListener('input', paint);
    area.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); go(); return; }
      if (e.key === 'Tab' && !e.shiftKey) {
        e.preventDefault();
        area.setRangeText('    ', area.selectionStart, area.selectionEnd, 'end');
        paint();
      }
    });
    restore.addEventListener('click', function () { area.value = original; paint(); });
    run.addEventListener('click', go);

    // ----- blanks: the reader completes the code before it becomes an ordinary editable cell
    var current = 0;
    function esc(t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
    function paintBlanks() {
      pre.innerHTML = highlight(template).replace(/NNBLANK(\d+)X/g, function (_, i) {
        var b = blanks[i];
        if (b.done) return '<span class="nn-blank is-done">' + esc(b.answer) + '</span>';
        return '<button type="button" class="nn-blank' + (+i === current ? ' is-current' : '') + '" data-i="' + i + '">?</button>';
      }) + '\n';
    }
    function ask(note) {
      var b = blanks[current], left = blanks.filter(function (x) { return !x.done; }).length;
      panel.innerHTML = '';
      panel.hidden = false;
      el('p', 'nn-panel-kicker', panel, T.blankOf(blanks.length - left + 1, blanks.length));
      el('p', 'nn-panel-text', panel, b.question || T.blankAsk);
      var row = el('div', 'nn-choices', panel);
      var why = el('p', 'nn-panel-why', panel, note || '');
      b.options.forEach(function (o) {
        var c = el('button', 'nn-choice', row, o.text);
        c.type = 'button';
        c.addEventListener('click', function () {
          if (o.text !== b.answer) {
            c.disabled = true;
            c.classList.add('is-wrong');
            why.textContent = T.blankNo + ' ' + o.why;
            return;
          }
          b.done = true;
          var next = -1;
          blanks.forEach(function (x, i) { if (next < 0 && !x.done) next = i; });
          if (next < 0) { finish(true); return; }
          current = next;
          paintBlanks();
          ask();
        });
      });
      var reveal = el('button', 'nn-panel-link', panel, T.blankReveal);
      reveal.type = 'button';
      reveal.addEventListener('click', function () { finish(false); });
    }
    function finish(won) {
      blanks.forEach(function (b) { b.done = true; });
      host.classList.remove('is-puzzle');
      panel.innerHTML = '';
      panel.hidden = !won;
      if (won) {
        el('p', 'nn-panel-text nn-panel-win', panel, T.blankWin);
        host.classList.add('is-won');
        go().then(function () { setTimeout(function () { if (!host.classList.contains('is-tour')) panel.hidden = true; }, 4000); });
      }
      paint();
    }
    pre.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button.nn-blank') : null;
      if (!b) return;
      current = +b.getAttribute('data-i');
      paintBlanks();
      ask();
    });

    // ----- tour: the code lights up a few lines at a time, with one sentence for each group
    var stop = -1;
    function range(step) {
      var lines = area.value.split('\n'), a = -1, b = -1, i;
      for (i = 0; i < lines.length && a < 0; i++) if (lines[i].indexOf(step.from) >= 0) a = i;
      if (a < 0) return null;
      if (!step.to) return [a, a];
      for (i = a; i < lines.length && b < 0; i++) if (lines[i].indexOf(step.to) >= 0) b = i;
      return [a, b < 0 ? a : b];
    }
    function paintTour() {
      var r = range(tour[stop]) || [-1, -1];
      pre.innerHTML = highlight(area.value).split('\n').map(function (line, i) {
        var state = i >= r[0] && i <= r[1] ? 'is-now' : (i < r[0] ? 'is-past' : 'is-next');
        return '<span class="nn-line ' + state + '">' + (line || ' ') + '</span>';
      }).join('\n') + '\n';
      panel.innerHTML = '';
      panel.hidden = false;
      el('p', 'nn-panel-kicker', panel, (stop + 1) + ' / ' + tour.length);
      el('p', 'nn-panel-text', panel).innerHTML = tour[stop].html;
      var nav = el('div', 'nn-panel-nav', panel);
      var prev = button('nn-btn-ghost', nav, '← ' + T.walkPrev);
      prev.disabled = stop === 0;
      prev.addEventListener('click', function () { stop--; paintTour(); });
      var next = button('nn-btn-primary', nav, stop === tour.length - 1 ? T.walkDone : T.walkNext + ' →');
      next.addEventListener('click', function () { if (stop === tour.length - 1) endTour(); else { stop++; paintTour(); } });
      var close = el('button', 'nn-panel-link', nav, T.walkClose);
      close.type = 'button';
      close.addEventListener('click', endTour);
      var now = pre.querySelector('.is-now');
      if (now && now.scrollIntoView) now.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
    function endTour() {
      stop = -1;
      host.classList.remove('is-tour');
      panel.hidden = true;
      paint();
    }
    if (bTour) bTour.addEventListener('click', function () {
      if (stop >= 0) { endTour(); return; }
      stop = 0;
      host.classList.add('is-tour');
      paintTour();
    });

    function go() {
      if (run.disabled) return Promise.resolve(false);
      run.disabled = true;
      host.classList.add('is-busy');
      if (!pyRef) { run.textContent = T.loadingBtn; show(T.loading, 'info'); }
      else run.textContent = T.running;
      return enqueue(function () {
        return loadPy().then(function (py) {
          run.textContent = T.running;
          var chain = Promise.resolve(true);
          cells.slice(0, cells.indexOf(cell)).forEach(function (prev) {
            chain = chain.then(function (okay) {
              if (!okay || (prev.lastRun === prev.code() && prev.id !== host.getAttribute('data-reset'))) return okay;
              return exec(py, prev, true);
            });
          });
          return chain.then(function (okay) {
            if (!okay) { show(T.prevFailed, 'error'); return false; }
            return exec(py, cell, false);
          });
        }, function () {
          show(T.netFail, 'error');
          return false;
        });
      }).catch(function (err) {
        show(T.crashed + '\n' + (err && err.message ? err.message : err), 'error');
        return false;
      }).then(function (okay) {
        run.disabled = false;
        host.classList.remove('is-busy');
        run.textContent = '▶ ' + T.run;
        return okay;
      });
    }
    if (blanks.length) {
      host.classList.add('is-puzzle');
      paintBlanks();
      ask();
    } else paint();
  }

  var fetched = {};
  // Copy a data file next to the script, so the Python code opens it like a local file.
  function provide(py, url) {
    if (!fetched[url]) {
      fetched[url] = fetch(url).then(function (r) {
        if (!r.ok) throw new Error(url + ': HTTP ' + r.status);
        return r.text();
      }).then(function (text) { py.FS.writeFile(url.split('/').pop(), text); });
      fetched[url].catch(function () { delete fetched[url]; });
    }
    return fetched[url];
  }

  function exec(py, cell, silent) {
    var lines = [], code = cell.code();
    py.setStdout({ batched: function (s) { lines.push(s); } });
    py.setStderr({ batched: function (s) { lines.push(s); } });
    return Promise.all(cell.files.map(function (u) { return provide(py, u); }))
      .then(function () { return py.loadPackagesFromImports(code); })
      .then(function () { return py.runPythonAsync(code); })
      .then(function () {
        cell.lastRun = code;
        if (!silent) cell.show(lines.length ? lines.join('\n') : T.noOutput);
        document.dispatchEvent(new CustomEvent('nn:ran', { detail: { id: cell.id, py: py, get: function (name) { return pyGet(py, name); } } }));
        return true;
      }, function (err) {
        cell.lastRun = null;
        // Keep the useful part of the traceback: what comes after Pyodide's own frames.
        var msg = String(err.message || err), at = msg.indexOf('File "<exec>"');
        cell.show((lines.length ? lines.join('\n') + '\n' : '') + (at >= 0 ? msg.slice(at) : msg).trim(), 'error');
        return false;
      });
  }
  function pyGet(py, name) {
    var v = py.globals.get(name);
    if (v && v.toJs) { var js = v.toJs(); v.destroy(); return js; }
    return v;
  }

  /* ---------- widget: what a Python cell learned ---------- */

  function result(host) {
    host.classList.add('nn-stage', 'nn-result');
    var grid = host.getAttribute('data-kind') === 'grid', filesVar = host.getAttribute('data-files') || 'mails';
    var title = el('div', 'nn-result-title', host, T.learned);
    var empty = el('p', 'nn-hint', host, T.notRun);
    var col = twoColumns(host);
    col.grid.hidden = true;
    title.hidden = true;
    var plot = createPlot(col.left);
    legend(col.left, grid ? T.zoneNet : T.zone);
    var score = el('div', 'nn-score', col.right);
    var readout = grid ? null : el('div', 'nn-readout', col.right);

    document.addEventListener('nn:ran', function (e) {
      if (e.detail.id !== host.getAttribute('data-cell')) return;
      var files, good;
      try {
        files = e.detail.get(filesVar).map(function (f) { return [+f[0], +f[1], +f[2]]; });
        plot.setData(files);
        if (grid) {
          // Ask the reader's own predict() for the whole surface in one call.
          var G = 56, flat = e.detail.py.runPython(
            '[float(predict(-0.7 + (i + 0.5) / ' + G + ' * 11.4, 10.7 - (j + 0.5) / ' + G + ' * 11.4)) for j in range(' + G + ') for i in range(' + G + ')]'
          );
          var values = flat.toJs(); flat.destroy();
          good = plot.setSurface(function (x, y) {
            var i = Math.min(G - 1, Math.max(0, Math.floor((x + 0.7) / 11.4 * G)));
            var j = Math.min(G - 1, Math.max(0, Math.floor((10.7 - y) / 11.4 * G)));
            return values[j * G + i];
          });
          good = files.filter(function (f) {
            return (e.detail.py.runPython('float(predict(' + f[0] + ', ' + f[1] + '))') > 0.5 ? 1 : 0) === f[2];
          }).length;
        } else {
          var m = { w1: +e.detail.get('w1'), w2: +e.detail.get('w2'), b: +e.detail.get('bias') };
          if (isNaN(m.w1) || isNaN(m.w2) || isNaN(m.b)) return;
          good = plot.setModel(m);
          readout.innerHTML = readoutHTML(m);
        }
      } catch (x) { return; }
      empty.hidden = true; col.grid.hidden = false; title.hidden = false;
      setScore(score, good, files.length, T.scoreLabel, good === files.length);
      if (!reducedMotion) { host.classList.remove('is-fresh'); void host.offsetWidth; host.classList.add('is-fresh'); }
    });
  }

  /* ---------- digits: samples from the dataset, and a drawing pad ---------- */

  function paintDigit(canvas, pixels) {
    var c = canvas.getContext('2d'), s = canvas.width / 8;
    for (var i = 0; i < 64; i++) {
      var v = Math.max(0, Math.min(1, pixels[i]));
      c.fillStyle = 'rgb(' + Math.round(20 + v * 235) + ',' + Math.round(23 + v * 232) + ',' + Math.round(32 + v * 223) + ')';
      c.fillRect((i % 8) * s, Math.floor(i / 8) * s, s, s);
    }
  }

  function samples(host) {
    host.classList.add('nn-stage', 'nn-samples');
    // The data file is large: fetch it when the reader gets close, not at page load.
    if ('IntersectionObserver' in window) {
      var near = new IntersectionObserver(function (entries) {
        if (!entries.some(function (e) { return e.isIntersecting; })) return;
        near.disconnect();
        fill();
      }, { rootMargin: '1200px 0px' });
      near.observe(host);
    } else fill();
    function fill() {
    fetch(host.getAttribute('data-src')).then(function (r) { return r.text(); }).then(function (text) {
      text.split('\n').slice(0, 20).forEach(function (row) {
        var v = row.split(',').map(Number);
        if (v.length < 65) return;
        var fig = el('figure', 'nn-sample', host), cv = el('canvas', null, fig);
        cv.width = cv.height = 64;
        paintDigit(cv, v.slice(0, 64).map(function (p) { return p / 16; }));
        el('figcaption', null, fig, v[64]);
      });
    }).catch(function () { el('p', 'nn-hint', host, T.samplesFail); });
    }
  }

  function draw(host) {
    host.classList.add('nn-stage');
    var col = twoColumns(host), cellId = host.getAttribute('data-cell'), src = host.getAttribute('data-weights');
    var wrap = el('div', 'nn-pad-wrap', col.left);
    var pad = el('canvas', 'nn-pad', wrap);
    pad.width = pad.height = 640;
    var placeholder = el('span', 'nn-pad-hint', wrap, T.drawHere);
    var bClear = button('nn-btn-ghost', wrap, T.clear);

    var answer = el('div', 'nn-answer is-empty', col.right);
    var big = el('b', null, answer, '?'), sure = el('span', null, answer);
    var bars = el('div', 'nn-digit-bars', col.right), cols = [];
    for (var d = 0; d < 10; d++) {
      var c = el('div', 'nn-digit-col', bars);
      cols.push({ col: c, fill: el('i', null, c) });
      el('span', null, c, d);
    }
    var seen = el('div', 'nn-seen', col.right);
    var small = el('canvas', 'nn-eight', seen);
    small.width = small.height = 64;
    el('span', null, seen, T.sees);
    var gate = el('div', 'nn-gate', host);
    gate.hidden = !cellId;
    el('span', null, gate, T.needTrain);
    var bTrain = button('nn-btn-primary', gate, T.trainNow);

    var ctx = pad.getContext('2d'), strokes = [], current = null, model = null, mine = false;
    var off = document.createElement('canvas');
    off.width = off.height = 32;
    var octx = off.getContext('2d', { willReadFrequently: true });

    function path(c, s, k, dx, dy) {
      c.beginPath();
      c.moveTo(s[0][0] * k + dx, s[0][1] * k + dy);
      for (var i = 1; i < s.length; i++) c.lineTo(s[i][0] * k + dx, s[i][1] * k + dy);
      if (s.length === 1) c.lineTo(s[0][0] * k + dx + 0.01, s[0][1] * k + dy);
      c.stroke();
    }
    function redraw() {
      ctx.clearRect(0, 0, 640, 640);
      ctx.lineWidth = 40; ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = '#fff';
      ctx.shadowColor = 'rgba(255, 255, 255, 0.55)'; ctx.shadowBlur = 24;
      strokes.forEach(function (s) { path(ctx, s, 2, 0, 0); });
      placeholder.hidden = strokes.length > 0;
      bClear.hidden = strokes.length === 0;
    }
    // The dataset was built by fitting each digit in a 32x32 bitmap, then counting ink in 4x4 blocks.
    function pixels() {
      var minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
      strokes.forEach(function (s) {
        s.forEach(function (p) {
          minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]);
          minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]);
        });
      });
      // In the dataset every digit fills the height of the bitmap and stays narrow (the outer columns are
      // empty), whatever its original proportions. A drawing is framed the same way: full height, at most
      // 16 pixels wide, and a flat stroke is never stretched into a tower.
      var pen = 4.6, w = Math.max(maxX - minX, 1), h = Math.max(maxY - minY, 1);
      var k = (32 - pen) / Math.max(w, h, 30);
      var ky = Math.min((32 - pen) / h, k * 1.6), kx = Math.min(ky, 16 / w);
      var cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
      octx.fillStyle = '#000'; octx.fillRect(0, 0, 32, 32);
      octx.strokeStyle = '#fff'; octx.lineWidth = pen; octx.lineCap = octx.lineJoin = 'round';
      strokes.forEach(function (s) {
        octx.beginPath();
        s.forEach(function (p, i) {
          var x = 16 + (p[0] - cx) * kx, y = 16 + (p[1] - cy) * ky;
          if (i) octx.lineTo(x, y); else octx.moveTo(x, y);
        });
        if (s.length === 1) octx.lineTo(16 + (s[0][0] - cx) * kx + 0.01, 16 + (s[0][1] - cy) * ky);
        octx.stroke();
      });
      var data = octx.getImageData(0, 0, 32, 32).data, out = [];
      for (var by = 0; by < 8; by++) {
        for (var bx = 0; bx < 8; bx++) {
          var sum = 0;
          for (var y = 0; y < 4; y++) for (var x = 0; x < 4; x++) sum += data[((by * 4 + y) * 32 + bx * 4 + x) * 4] / 255;
          out.push(Math.min(1, sum / 14));
        }
      }
      return out;
    }
    // The same forward pass as the article's numpy cell, for the network trained ahead of time.
    function fromWeights(w) {
      return function (px) {
        var H = w.b1.length, hidden = [], scores = [], i, j, k, max = -1e9, sum = 0;
        for (j = 0; j < H; j++) {
          var h = w.b1[j];
          for (i = 0; i < 64; i++) h += px[i] * w.W1[i][j];
          hidden.push(Math.max(0, h));
        }
        for (k = 0; k < 10; k++) {
          var sc = w.b2[k];
          for (j = 0; j < H; j++) sc += hidden[j] * w.W2[j][k];
          scores.push(sc); max = Math.max(max, sc);
        }
        scores = scores.map(function (v) { v = Math.exp(v - max); sum += v; return v; });
        return scores.map(function (v) { return v / sum; });
      };
    }
    function fromPython(px) {
      pyRef.globals.set('_drawn', pyRef.toPy(px));
      var r = pyRef.runPython('[float(p) for p in forward(np.array([_drawn]))[1][0]]'), probs = r.toJs();
      r.destroy();
      return probs;
    }
    function read() {
      var px = strokes.length ? pixels() : new Array(64).fill(0), probs = null;
      paintDigit(small, px);
      if (strokes.length && model) { try { probs = model(px); } catch (e) { probs = null; } }
      if (!probs) {
        answer.classList.add('is-empty');
        big.textContent = '?'; sure.textContent = '';
        cols.forEach(function (c) { c.fill.style.height = '2px'; c.col.classList.remove('is-top'); });
        return;
      }
      var best = 0;
      probs.forEach(function (p, i) { if (p > probs[best]) best = i; });
      cols.forEach(function (c, i) {
        c.fill.style.height = Math.max(2, Math.round(probs[i] * 30)) + 'px';
        c.col.classList.toggle('is-top', i === best);
      });
      answer.classList.remove('is-empty');
      big.textContent = best;
      sure.innerHTML = T.sure(Math.round(probs[best] * 100)) + (mine ? '<br>' + T.yours : '');
    }

    function point(e) {
      var r = pad.getBoundingClientRect();
      return [(e.clientX - r.left) * 320 / r.width, (e.clientY - r.top) * 320 / r.height];
    }
    pad.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      try { pad.setPointerCapture(e.pointerId); } catch (err) { /* capture is a comfort, drawing works without it */ }
      current = [point(e)];
      strokes.push(current);
      redraw(); read();
    });
    pad.addEventListener('pointermove', function (e) {
      if (!current) return;
      current.push(point(e));
      redraw(); read();
    });
    function end() { current = null; }
    pad.addEventListener('pointerup', end);
    pad.addEventListener('pointercancel', end);
    bClear.addEventListener('click', function () { strokes = []; redraw(); read(); });
    bTrain.addEventListener('click', function () {
      var cell = cellsById[cellId];
      if (!cell) return;
      bTrain.disabled = true;
      cell.go().then(function () { bTrain.disabled = false; });
    });
    if (src) {
      fetch(src).then(function (r) { return r.json(); }).then(function (w) { model = fromWeights(w); read(); }).catch(function () {});
    }
    if (cellId) {
      document.addEventListener('nn:ran', function (e) {
        if (e.detail.id !== cellId) return;
        model = fromPython; mine = true;
        gate.hidden = true;
        read();
      });
    }
    host.draw = function (list) { strokes = list; redraw(); read(); };
    redraw(); read();
  }

  /* ---------- boot ---------- */

  function boot() {
    var kinds = { manual: manual, training: training, descent: descent, network: network, result: result, samples: samples, draw: draw };
    var hosts = document.querySelectorAll('.nn-py');
    hosts.forEach(pyCell);
    // Fetch Python as the reader approaches the first cell, and numpy before the first cell that needs it,
    // so that a click on Run answers at once.
    if (hosts.length && 'IntersectionObserver' in window) {
      var warm = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          warm.unobserve(entry.target);
          var numpy = /import numpy/.test(entry.target.querySelector('textarea').value);
          loadPy().then(function (py) { if (numpy) return py.loadPackage('numpy'); }).catch(function () {});
        });
      }, { rootMargin: '2500px 0px' });
      warm.observe(hosts[0]);
      hosts.forEach(function (h) { if (/import numpy/.test(h.querySelector('textarea').value)) warm.observe(h); });
    }
    document.querySelectorAll('[data-nn]').forEach(function (host) {
      var fn = kinds[host.getAttribute('data-nn')];
      if (fn) fn(host);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
