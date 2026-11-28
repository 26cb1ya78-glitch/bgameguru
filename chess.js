// Feature 4: interactive chess board
var layout = ['rnbqkbnr', 'pppppppp', '', '', '', '', 'PPPPPPPP', 'RNBQKBNR'];
var symbols = { r:'♜', n:'♞', b:'♝', q:'♛', k:'♚', p:'♟', R:'♖', N:'♘', B:'♗', Q:'♕', K:'♔', P:'♙' };
var info = {
  p: 'Pawn: moves forward 1 square (2 on its first move) and captures diagonally.',
  r: 'Rook: moves any number of squares in straight lines (horizontal or vertical).',
  n: 'Knight: moves in an L-shape (2 + 1) and is the only piece that can jump over others.',
  b: 'Bishop: moves any number of squares diagonally.',
  q: 'Queen: moves like a rook and a bishop combined. The strongest piece.',
  k: 'King: moves 1 square in any direction. Protect it at all costs!'
};
var board = document.getElementById('board');
var selected = null;
for (var r = 0; r < 8; r++) {
  for (var c = 0; c < 8; c++) {
    var sq = document.createElement('div');
    sq.className = 'sq ' + ((r + c) % 2 === 0 ? 'light' : 'dark');
    var p = layout[r][c];
    sq.textContent = p ? symbols[p] : '';
    sq.dataset.piece = p || '';
    sq.addEventListener('click', function () {
      if (selected) selected.classList.remove('selected');
      selected = this;
      this.classList.add('selected');
      var p = this.dataset.piece;
      document.getElementById('pieceInfo').textContent =
        p ? info[p.toLowerCase()] : 'Empty square. Click a piece to see how it moves.';
    });
    board.appendChild(sq);
  }
}
