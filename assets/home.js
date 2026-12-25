/* Homepage: day/night theme and the contact note. */
(function () {
  var body = document.body, mine = body.dataset.theme, link = document.querySelector('.theme');

  // Dark from 7 pm to 7 am on the visitor's clock. The sun/moon button wins for the rest of the visit.
  var choice = null;
  try { choice = sessionStorage.getItem('dd-theme-choice'); } catch (e) {}
  var hr = new Date().getHours(), want = choice || (hr >= 19 || hr < 7 ? 'dark' : 'light');
  link.addEventListener('click', function (e) {
    if (e.isTrusted) try { sessionStorage.setItem('dd-theme-choice', mine === 'dark' ? 'light' : 'dark'); } catch (err) {}
  });
  if (want !== mine) { link.click(); return; }

  // Notes are emailed to Dhairya through Formspree. In a Claude preview nothing is sent.
  var ENDPOINT = 'https://formspree.io/f/xppqdjok';
  var host = location.hostname, preview = !host || /claude|anthropic|localhost|127\.0\.0\.1/i.test(host);
  var form = document.querySelector('form'), note = form.querySelector('#m-note'), li = form.querySelector('#m-li');
  var trap = form.querySelector('[name=_gotcha]'), btn = form.querySelector('button'), msg = form.querySelector('#m-msg');
  function say(text, cls) { msg.textContent = text; msg.className = cls || ''; }
  function bad(el, text) { el.setAttribute('aria-invalid', 'true'); say(text, 'bad'); el.focus(); }
  [note, li].forEach(function (el) { el.addEventListener('input', function () { if (el.getAttribute('aria-invalid') === 'true') { el.removeAttribute('aria-invalid'); say(''); } }); });
  function done(ok, text) {
    btn.disabled = false; btn.textContent = 'Send note';
    say(text, ok ? 'ok' : 'bad');
    if (ok) form.reset();
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (btn.disabled) return;
    var text = note.value.trim(), url = li.value.trim();
    if (!text) return bad(note, 'Write a note first.');
    if (url && !/^https?:\/\//i.test(url)) url = 'https://' + url;
    if (!/^https?:\/\/([a-z]{2,3}\.)?linkedin\.com\/(in|pub)\/[A-Za-z0-9\-_%.]+\/?(\?.*)?$/i.test(url)) return bad(li, 'Add your LinkedIn profile link, like linkedin.com/in/your-name.');
    if (trap.value) return done(true, 'Thanks!');
    btn.disabled = true; btn.textContent = 'Sending…'; say('');
    if (preview) return setTimeout(function () { done(true, 'Preview only: on the live site this goes to my inbox.'); }, 600);
    fetch(ENDPOINT, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ note: text, linkedin: url, _subject: 'New note from your portfolio' }) })
      .then(function (r) { done(r.ok, r.ok ? 'Thanks. Your note is on its way to my inbox.' : 'That didn’t send. Please try again, or email me.'); })
      .catch(function () { done(false, 'That didn’t send. Check your connection, or email me.'); });
  });
})();
