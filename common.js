// Highlight the current page in the navigation
var here = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('nav a').forEach(function (a) {
  if (a.getAttribute('href') === here) a.classList.add('active');
});

// Feature 1: accordion rules
document.querySelectorAll('.rule-btn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    btn.nextElementSibling.classList.toggle('open');
  });
});

// Built-in tips (same as the XML files) used only if the XML cannot be loaded
var fallbackTips = {
  'chess.xml': ['Control the centre squares early.', 'Develop knights and bishops before moving the queen.', 'Castle early to keep your king safe.'],
  'carrom.xml': ['Break the circle of coins with a strong first shot.', 'Pocket your own coins before going for the queen.', 'Keep the striker away from the pockets to avoid fouls.'],
  'scrabble.xml': ['Learn short words that use Q, Z, J and X.', 'Save the S tile for a high-scoring play.', 'Place high-value letters on premium squares.'],
  'tictactoe.xml': ['Start in the centre or a corner.', 'Always block when your opponent has two in a row.', 'Create a fork: two ways to win at once.']
};

// Feature 2: random tip loaded from XML (needs a web server; falls back if not)
var tipBtn = document.getElementById('tipBtn');
if (tipBtn) {
  tipBtn.addEventListener('click', function () {
    var out = document.getElementById('tipText');
    fetch(tipBtn.dataset.xml)
      .then(function (r) { return r.text(); })
      .then(function (text) {
        var xml = new DOMParser().parseFromString(text, 'application/xml');
        var tips = xml.getElementsByTagName('tip');
        out.textContent = tips[Math.floor(Math.random() * tips.length)].textContent;
      })
      .catch(function () {
        // XML cannot be fetched when the page is opened by double-click (file://),
        // so show a built-in tip instead. On a web server the XML file is used.
        var list = fallbackTips[tipBtn.dataset.xml] || [];
        out.textContent = list[Math.floor(Math.random() * list.length)];
      });
  });
}

// Feature 3: quiz with form validation
var quiz = document.getElementById('quizForm');
if (quiz) {
  var answers = JSON.parse(quiz.dataset.answers);
  quiz.addEventListener('submit', function (e) {
    e.preventDefault();
    var error = document.getElementById('error');
    var result = document.getElementById('result');
    var name = document.getElementById('pname').value.trim();
    error.textContent = '';
    result.textContent = '';
    if (name.length < 2) { error.textContent = 'Please enter your name (at least 2 letters).'; return; }
    var score = 0;
    for (var q in answers) {
      var chosen = quiz.querySelector('input[name="' + q + '"]:checked');
      if (!chosen) { error.textContent = 'Please answer all questions.'; return; }
      if (chosen.value === answers[q]) score++;
    }
    result.textContent = 'Well done, ' + name + '! You scored ' + score + ' out of 3.';
  });
}
