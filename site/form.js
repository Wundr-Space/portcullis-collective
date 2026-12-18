(function () {
  var form = document.getElementById('join');
  if (!form) return;

  // One hidden status line, so a screen reader hears a warning near the limit
  // and not a running count on every key press.
  var status = document.createElement('p');
  status.className = 'hidden';
  status.setAttribute('role', 'status');
  form.appendChild(status);

  var updaters = [];

  form.querySelectorAll('textarea[maxlength]').forEach(function (box) {
    var count = document.getElementById(box.id + '-count');
    if (!count) return;
    var max = box.maxLength;
    var lastBand = null;

    function update() {
      var used = box.value.length;
      var left = max - used;
      var full = left <= 0;

      count.textContent = used + ' / ' + max + ' characters' + (full ? '. That is the limit.' : '');
      count.classList.toggle('full', full);

      var band = full ? 0 : left <= 20 ? 20 : left <= 50 ? 50 : null;
      if (band !== null && band !== lastBand) {
        status.textContent = full
          ? 'You have reached the ' + max + ' character limit.'
          : left + ' characters left.';
      }
      lastBand = band;
    }

    box.addEventListener('input', update);
    updaters.push(update);
    update();
  });

  // The browser can refill the boxes when someone comes back to the page.
  window.addEventListener('pageshow', function () {
    updaters.forEach(function (update) { update(); });
  });
})();
