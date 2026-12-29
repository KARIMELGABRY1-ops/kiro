/* Teachers KIRO is working with from the start of 2027.
   Add one object per teacher to the list below:
   { name: "الاسم", subject: "المادة", page: "https://facebook.com/...", img: "assets/img/people/xxx.webp" }
   page is kept for the record only; the card itself is not a link.
   img is optional; without it the card shows the first letter in the gold tile.
   Order in the list is the order on the strip. */
window.KIRO_NEXT_TEACHERS = [
  {
    name: 'هيستوريا - Historia',
    subject: 'مدرس',
    page: 'https://www.facebook.com/profile.php?id=61595773037514',
    img: 'assets/img/people/2027-historia.webp'
  },
  {
    name: 'أ.حمدي علاء - Mr. Hamdy Alaa',
    subject: 'لغة عربية',
    page: 'https://www.facebook.com/a.hmdy.la.mr.hamdy.alaa',
    img: 'assets/img/people/2027-hamdy-alaa.webp'
  },
  {
    name: 'بالعربي كود - Bl3arabycode',
    subject: 'برمجة',
    page: 'https://www.facebook.com/profile.php?id=61594122833207',
    img: 'assets/img/people/2027-bl3arabycode.webp'
  }
];

(function () {
  function card(t, dup) {
    /* a card, not a link: nothing on this strip sends anyone off to the
       teacher's own page. page stays in the data as the source of the entry. */
    var a = document.createElement('span');
    a.className = 'pcard';
    if (dup) a.setAttribute('aria-hidden', 'true');
    var tile = document.createElement('span');
    tile.className = 'pcard-img';
    if (t.img) {
      var im = document.createElement('img');
      im.src = t.img; im.alt = dup ? '' : t.name;
      im.width = 240; im.height = 240; im.loading = 'lazy';
      tile.appendChild(im);
    } else {
      tile.className += ' pcard-initial';
      tile.textContent = (t.name || '?').trim().charAt(0);
    }
    var body = document.createElement('span');
    body.className = 'pcard-body';
    var b = document.createElement('b');
    b.textContent = t.name || '';
    body.appendChild(b);
    if (t.subject) {
      var s = document.createElement('small');
      s.textContent = t.subject;
      body.appendChild(s);
    }
    a.appendChild(tile);
    a.appendChild(body);
    return a;
  }

  function render() {
    var sec = document.getElementById('next2027');
    if (!sec) return;
    var track = document.getElementById('next2027Track');
    if (!track) return;
    track.innerHTML = '';
    track.style.animation = '';
    var list = (window.KIRO_NEXT_TEACHERS || []).filter(function (t) { return t && t.name; });

    if (!list.length) {
      var empty = document.createElement('span');
      empty.className = 'pcard is-empty';
      empty.textContent = 'قايمة 2027 بتتجهّز';
      track.appendChild(empty);
      track.style.animation = 'none';
      track.style.width = '100%';
      track.style.justifyContent = 'center';
      return;
    }

    /* one "set" wide enough to read, then the set four times: the strip animation
       travels 25% of the track, so four identical copies loop with no seam. */
    var per = Math.max(3, Math.ceil((window.innerWidth * 1.6) / 230));
    var reps = Math.ceil(per / list.length);
    var set = [];
    for (var r = 0; r < reps; r++) set = set.concat(list);
    for (var c = 0; c < 4; c++) {
      for (var i = 0; i < set.length; i++) track.appendChild(card(set[i], c > 0));
    }
  }

  window.kiroNextRender = render;
  render();
})();
