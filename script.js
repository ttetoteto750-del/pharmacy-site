(function () {
  'use strict';

  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lb-img');

  document.querySelectorAll('.zoom').forEach(function (btn) {
    btn.addEventListener('click', function () {
      lbImg.src = btn.getAttribute('data-full');
      lbImg.alt = btn.querySelector('img') ? btn.querySelector('img').alt : '';
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  function close() {
    lb.hidden = true;
    lbImg.removeAttribute('src');
    document.body.style.overflow = '';
  }

  lb.addEventListener('click', function (e) {
    if (e.target === lb || e.target.classList.contains('lb-close')) close();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !lb.hidden) close();
  });
})();
