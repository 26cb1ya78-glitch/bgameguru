// 1. Accordion for rules
document.querySelectorAll('.rule-btn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    btn.nextElementSibling.classList.toggle('open');
  });
});

// 2. Dice roller
var rolls = 0, sixes = 0;
var faces = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
var messages = {
  1: 'You rolled 1: move a token one step.',
  2: 'You rolled 2: move a token two steps.',
  3: 'You rolled 3: move a token three steps.',
  4: 'You rolled 4: move a token four steps.',
  5: 'You rolled 5: move a token five steps.',
  6: 'You rolled 6! Release a token or move, then roll again!'
};
document.getElementById('rollBtn').addEventListener('click', function () {
  var dice = document.getElementById('dice');
  var n = Math.floor(Math.random() * 6) + 1;
  dice.classList.remove('rolling');
  void dice.offsetWidth; // restart animation
  dice.classList.add('rolling');
  dice.textContent = faces[n - 1];
  rolls++;
  if (n === 6) sixes++;
  document.getElementById('diceMsg').textContent = messages[n];
  document.getElementById('rollCount').textContent = rolls;
  document.getElementById('sixCount').textContent = sixes;
});

// 3. Random tip loaded from XML (needs a web server or GitHub Pages)
var fallbackTips = [
  'Keep a token on a safe square when opponents are close behind.',
  'Capture an opponent whenever it is safe to do so.',
  'Do not rush one token; spread your moves across several.'
];
document.getElementById('tipBtn').addEventListener('click', function () {
  var out = document.getElementById('tipText');
  fetch('ludo.xml')
    .then(function (r) { return r.text(); })
    .then(function (text) {
      var xml = new DOMParser().parseFromString(text, 'application/xml');
      var tips = xml.getElementsByTagName('tip');
      out.textContent = tips[Math.floor(Math.random() * tips.length)].textContent;
    })
    .catch(function () {
      out.textContent = fallbackTips[Math.floor(Math.random() * fallbackTips.length)];
    });
});

// 4. Quiz with form validation
var answers = { q1: 'b', q2: 'a', q3: 'c' };
document.getElementById('quizForm').addEventListener('submit', function (e) {
  e.preventDefault();
  var error = document.getElementById('error');
  var result = document.getElementById('result');
  var name = document.getElementById('pname').value.trim();
  error.textContent = '';
  result.textContent = '';

  if (name.length < 2) { error.textContent = 'Please enter your name (at least 2 letters).'; return; }
  var score = 0;
  for (var q in answers) {
    var chosen = document.querySelector('input[name="' + q + '"]:checked');
    if (!chosen) { error.textContent = 'Please answer all questions.'; return; }
    if (chosen.value === answers[q]) score++;
  }
  result.textContent = 'Well done, ' + name + '! You scored ' + score + ' out of 3.';
});

// Feature 5: interactive Ludo board (click any part)
(function () {
  var board = document.getElementById('ludoBoard');
  var infoBox = document.getElementById('ludoInfo');
  var col = { red: ['#e63946', '#f9b8bd'], green: ['#2a9d8f', '#a9ddd6'],
              yellow: ['#f4c542', '#fbe6a2'], blue: ['#3a86ff', '#b5d1ff'] };
  var starts = { '6,1': 'red', '1,8': 'green', '8,13': 'yellow', '13,6': 'blue' };
  var stars = ['8,2', '2,6', '6,12', '12,8'];
  var tokens = {
    red: ['1,1', '1,4', '4,1', '4,4'], green: ['1,10', '1,13', '4,10', '4,13'],
    yellow: ['10,10', '10,13', '13,10', '13,13'], blue: ['10,1', '10,4', '13,1', '13,4']
  };
  function yardOf(r, c) {
    if (r < 6 && c < 6) return 'red';
    if (r < 6 && c > 8) return 'green';
    if (r > 8 && c > 8) return 'yellow';
    if (r > 8 && c < 6) return 'blue';
    return null;
  }
  function homeOf(r, c) {
    if (r === 7 && c >= 1 && c <= 5) return 'red';
    if (c === 7 && r >= 1 && r <= 5) return 'green';
    if (r === 7 && c >= 9 && c <= 13) return 'yellow';
    if (c === 7 && r >= 9 && r <= 13) return 'blue';
    return null;
  }
  function tokenAt(key) {
    for (var k in tokens) if (tokens[k].indexOf(key) > -1) return k;
    return null;
  }
  for (var r = 0; r < 15; r++) {
    for (var c = 0; c < 15; c++) {
      var key = r + ',' + c, cell = document.createElement('div');
      cell.className = 'lc';
      var yard = yardOf(r, c), home = homeOf(r, c), msg;
      if (yard) {
        cell.style.background = col[yard][1];
        msg = yard + ' yard: all four ' + yard + ' tokens wait here until a 6 is rolled.';
        var t = tokenAt(key);
        if (t) {
          var tok = document.createElement('span');
          tok.className = 'tok';
          tok.style.background = col[t][0];
          tok.dataset.info = t + ' token: needs a 6 to leave the yard, then races one full lap to the centre.';
          cell.appendChild(tok);
        }
      } else if (r > 5 && r < 9 && c > 5 && c < 9) {
        cell.style.background = '#fff';
        msg = 'Centre (home): a token must reach this with an exact roll. Bring all four here to win.';
        if (r === 7 && c === 7) cell.textContent = '🏠';
      } else if (home) {
        cell.style.background = col[home][0];
        msg = home + ' home column: after one lap, ' + home + ' tokens walk up this column to the centre. Opponents cannot enter it.';
      } else if (starts[key]) {
        cell.style.background = col[starts[key]][0];
        cell.textContent = '★';
        msg = starts[key] + ' start square: a ' + starts[key] + ' token lands here when you roll a 6. It is also a safe square.';
      } else if (stars.indexOf(key) > -1) {
        cell.textContent = '☆';
        msg = 'Safe square (star): a token here cannot be captured.';
      } else {
        msg = 'Path square: tokens move clockwise along these squares. Landing on an opponent here sends it back to its yard.';
      }
      cell.dataset.info = msg;
      board.appendChild(cell);
    }
  }
  var selected = null;
  board.addEventListener('click', function (e) {
    var t = e.target.closest('[data-info]');
    if (!t) return;
    if (selected) selected.classList.remove('selected');
    selected = t.classList.contains('tok') ? t.parentNode : t;
    selected.classList.add('selected');
    infoBox.textContent = t.dataset.info;
  });
})();
