(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  var sections = links.map(function (link) {
    return document.querySelector(link.getAttribute('href'));
  }).filter(Boolean);

  function updateNav() {
    var current = sections[0] ? sections[0].id : '';
    var offset = window.scrollY + 90;
    sections.forEach(function (section) {
      if (section.offsetTop <= offset) current = section.id;
    });
    links.forEach(function (link) {
      link.classList.toggle('on', link.getAttribute('href') === '#' + current);
    });
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  var box = document.getElementById('lb');
  var boxImg = box ? box.querySelector('img') : null;
  document.querySelectorAll('a.zoom').forEach(function (anchor) {
    anchor.addEventListener('click', function (event) {
      event.preventDefault();
      if (!box || !boxImg) return;
      boxImg.src = anchor.getAttribute('href');
      boxImg.alt = anchor.querySelector('img') ? anchor.querySelector('img').alt : '';
      box.classList.add('on');
    });
  });
  if (box) {
    box.addEventListener('click', function () { box.classList.remove('on'); });
  }

  document.querySelectorAll('.copy').forEach(function (button) {
    button.addEventListener('click', function () {
      var text = button.parentElement.querySelector('pre').innerText;
      navigator.clipboard.writeText(text).then(function () {
        button.textContent = 'Copied';
        setTimeout(function () { button.textContent = 'Copy'; }, 1200);
      });
    });
  });
})();
