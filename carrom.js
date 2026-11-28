// Feature 4: carrom score tracker
var total = 0;
var form = document.getElementById('scoreForm');
form.addEventListener('submit', function (e) {
  e.preventDefault();
  var err = document.getElementById('scoreError');
  var raw = document.getElementById('coins').value;
  var coins = parseInt(raw, 10);
  err.textContent = '';
  if (raw === '' || isNaN(coins) || coins < 0 || coins > 9) {
    err.textContent = 'Enter a number of coins between 0 and 9.';
    return;
  }
  total += coins + parseInt(document.getElementById('queen').value, 10);
  document.getElementById('total').textContent = total;
  document.getElementById('scoreMsg').textContent =
    total >= 25 ? '🏆 You reached 25 points. You win the game!' : (25 - total) + ' points to go.';
});
document.getElementById('resetScore').addEventListener('click', function () {
  total = 0;
  document.getElementById('total').textContent = 0;
  document.getElementById('scoreMsg').textContent = '';
  document.getElementById('scoreError').textContent = '';
});

// Feature 5: interactive Carrom board (click any part)
(function () {
  var box = document.getElementById('carromBoard');
  var infoBox = document.getElementById('carromInfo');
  var NS = 'http://www.w3.org/2000/svg';
  function mk(tag, attrs, info) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (info) e.setAttribute('data-info', info);
    return e;
  }
  var svg = mk('svg', { viewBox: '0 0 400 400', 'class': 'carrom-svg' });
  svg.appendChild(mk('rect', { x: 0, y: 0, width: 400, height: 400, rx: 10, fill: '#8d5524' },
    'Wooden frame: the border of the board. Coins that hit it bounce back onto the surface.'));
  svg.appendChild(mk('rect', { x: 22, y: 22, width: 356, height: 356, fill: '#f1dca7' },
    'Playing surface: a smooth, powdered surface so the striker and coins slide easily.'));
  [[34, 34], [366, 34], [34, 366], [366, 366]].forEach(function (p) {
    svg.appendChild(mk('circle', { cx: p[0], cy: p[1], r: 17, fill: '#222' },
      'Pocket: pocket your own coins here. Pocketing the striker is a foul.'));
  });
  svg.appendChild(mk('circle', { cx: 200, cy: 200, r: 50, fill: 'none', stroke: '#b22222', 'stroke-width': 2 },
    'Centre circle: the queen and coins are placed here at the start of the game.'));
  [0, 90, 180, 270].forEach(function (a) {
    var g = mk('g', { transform: 'rotate(' + a + ' 200 200)' });
    g.appendChild(mk('line', { x1: 85, y1: 335, x2: 315, y2: 335, stroke: '#333', 'stroke-width': 2 },
      'Baseline: the striker must be placed on your baseline and flicked from there.'));
    g.appendChild(mk('circle', { cx: 85, cy: 335, r: 9, fill: '#e63946', stroke: '#333' },
      'Baseline circle: the striker must touch the baseline and these circles when you shoot.'));
    g.appendChild(mk('circle', { cx: 315, cy: 335, r: 9, fill: '#e63946', stroke: '#333' },
      'Baseline circle: the striker must touch the baseline and these circles when you shoot.'));
    svg.appendChild(g);
  });
  function coin(x, y, kind) {
    var isBlack = kind === 'black';
    svg.appendChild(mk('circle', { cx: x, cy: y, r: 9, fill: isBlack ? '#222' : '#fff', stroke: isBlack ? '#000' : '#999' },
      (isBlack ? 'Black coin: one of 9 black coins. The player on black pockets these. ' : 'White coin: one of 9 white coins. The player on white pockets these. ') +
      'Each coin left on the board when the other player finishes is 1 point.'));
  }
  function ring(n, radius, offset) {
    for (var i = 0; i < n; i++) {
      var ang = (offset + i * 360 / n) * Math.PI / 180;
      coin(200 + radius * Math.cos(ang), 200 + radius * Math.sin(ang), i % 2 ? 'white' : 'black');
    }
  }
  ring(6, 20, -90);
  ring(12, 38, -75);
  svg.appendChild(mk('circle', { cx: 200, cy: 200, r: 10, fill: '#c1121f', stroke: '#600' },
    'Queen (red): worth 3 points. Pocket it, then cover it by pocketing one of your own coins on the same turn.'));
  box.appendChild(svg);
  var sel = null;
  svg.addEventListener('click', function (e) {
    var t = e.target.closest('[data-info]');
    if (!t) return;
    if (sel) sel.classList.remove('sel');
    sel = t;
    t.classList.add('sel');
    infoBox.textContent = t.getAttribute('data-info');
  });
})();
