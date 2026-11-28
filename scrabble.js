// Feature 4: Scrabble word score calculator
var groups = { 1:'AEILNORSTU', 2:'DG', 3:'BCMP', 4:'FHVWY', 5:'K', 8:'JX', 10:'QZ' };
var values = {};
for (var pts in groups) {
  groups[pts].split('').forEach(function (ch) { values[ch] = parseInt(pts, 10); });
}
document.getElementById('wordForm').addEventListener('submit', function (e) {
  e.preventDefault();
  var err = document.getElementById('wordError');
  var out = document.getElementById('wordResult');
  var word = document.getElementById('word').value.trim().toUpperCase();
  err.textContent = '';
  out.textContent = '';
  if (!/^[A-Z]{2,15}$/.test(word)) {
    err.textContent = 'Enter 2 to 15 letters (A-Z only, no spaces or numbers).';
    return;
  }
  var sum = 0, parts = [];
  word.split('').forEach(function (ch) { sum += values[ch]; parts.push(ch + '=' + values[ch]); });
  var mult = parseInt(document.getElementById('mult').value, 10);
  var score = sum * mult + (word.length === 7 ? 50 : 0);
  out.textContent = parts.join(', ') + ' → ' + sum + ' × ' + mult +
    (word.length === 7 ? ' + 50 bonus' : '') + ' = ' + score + ' points';
});

// Feature 5: interactive Scrabble board (click any square)
(function () {
  var board = document.getElementById('scrabbleBoard');
  var infoBox = document.getElementById('scrabbleInfo');
  var map = {
    TW: '0,0 0,7 0,14 7,0 7,14 14,0 14,7 14,14',
    DW: '1,1 2,2 3,3 4,4 1,13 2,12 3,11 4,10 13,1 12,2 11,3 10,4 13,13 12,12 11,11 10,10',
    TL: '1,5 1,9 5,1 5,5 5,9 5,13 9,1 9,5 9,9 9,13 13,5 13,9',
    DL: '0,3 0,11 2,6 2,8 3,0 3,7 3,14 6,2 6,6 6,8 6,12 7,3 7,11 8,2 8,6 8,8 8,12 11,0 11,7 11,14 12,6 12,8 14,3 14,11'
  };
  var type = {};
  for (var t in map) map[t].split(' ').forEach(function (k) { type[k] = t; });
  var text = {
    TW: 'Triple Word Score: multiplies the score of the whole word by 3.',
    DW: 'Double Word Score: multiplies the score of the whole word by 2.',
    TL: 'Triple Letter Score: the tile on this square counts 3 times.',
    DL: 'Double Letter Score: the tile on this square counts 2 times.',
    C: 'Centre star (counts as Double Word): the first word of the game must cover this square.',
    N: 'Normal square: no bonus.'
  };
  for (var r = 0; r < 15; r++) {
    for (var c = 0; c < 15; c++) {
      var key = r + ',' + c, k = (r === 7 && c === 7) ? 'C' : (type[key] || 'N');
      var cell = document.createElement('div');
      cell.className = 'sc ' + k;
      cell.textContent = k === 'C' ? '★' : (k === 'N' ? '' : k);
      cell.dataset.info = text[k];
      board.appendChild(cell);
    }
  }
  var sel = null;
  board.addEventListener('click', function (e) {
    var t = e.target.closest('.sc');
    if (!t) return;
    if (sel) sel.classList.remove('selected');
    sel = t;
    t.classList.add('selected');
    infoBox.textContent = t.dataset.info;
  });
})();
