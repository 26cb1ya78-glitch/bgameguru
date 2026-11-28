// Feature 4: playable Tic Tac Toe
var lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
var cells = [], state, turn, over;
var scores = { X: 0, O: 0, D: 0 };
var boardEl = document.getElementById('ttt');
var statusEl = document.getElementById('status');

for (var i = 0; i < 9; i++) {
  var b = document.createElement('button');
  b.className = 'cell';
  b.dataset.i = i;
  b.addEventListener('click', play);
  boardEl.appendChild(b);
  cells.push(b);
}

function newGame() {
  state = Array(9).fill('');
  turn = 'X';
  over = false;
  cells.forEach(function (c) { c.textContent = ''; c.classList.remove('win'); });
  statusEl.textContent = "Player X's turn";
}

function play() {
  var i = this.dataset.i;
  if (over || state[i]) return;
  state[i] = turn;
  this.textContent = turn;
  var win = lines.find(function (l) {
    return state[l[0]] && state[l[0]] === state[l[1]] && state[l[1]] === state[l[2]];
  });
  if (win) {
    win.forEach(function (k) { cells[k].classList.add('win'); });
    statusEl.textContent = '🎉 Player ' + turn + ' wins!';
    scores[turn]++;
    over = true;
  } else if (state.every(Boolean)) {
    statusEl.textContent = "It's a draw!";
    scores.D++;
    over = true;
  } else {
    turn = turn === 'X' ? 'O' : 'X';
    statusEl.textContent = "Player " + turn + "'s turn";
  }
  document.getElementById('xScore').textContent = scores.X;
  document.getElementById('oScore').textContent = scores.O;
  document.getElementById('dScore').textContent = scores.D;
}
document.getElementById('newGame').addEventListener('click', newGame);
newGame();
