/* Adapter only: turns content.js into the shapes the interface uses. Edit content.js, not this file. */
(function () {
  var C = window.ATLAS_CONTENT, DEPTS = {}, WISHES = {};
  C.index.departments.forEach(function (d) { DEPTS[d.label] = d.label; });
  C.index.emotions.forEach(function (d) { WISHES[d.label] = d.label; });
  /* Direction C sets the question either side of the figure. Split near the middle, at a space,
     and avoid leaving a small word (a, the, of, my…) stranded at the end of the first half. */
  var WEAK = /^(a|an|the|of|to|in|on|at|by|for|and|or|my|i|is|it|as|with|from|that|be|can|if|how|what)$/i;
  function split(q) {
    var best = -1, bs = 1e9;
    for (var i = 1; i < q.length - 1; i++) {
      if (q[i] !== ' ') continue;
      var prev = q.slice(0, i).split(' ').pop().replace(/[^A-Za-z']/g, '');
      var sc = Math.abs(i - q.length * 0.47) + (WEAK.test(prev) ? 7 : 0);
      if (sc < bs) { bs = sc; best = i; }
    }
    return best < 0 ? q : q.slice(0, best) + ' | ' + q.slice(best + 1);
  }
  window.DEPTS = DEPTS; window.WISHES = WISHES;
  window.SELVES = C.characters.map(function (c, i) {
    if (!DEPTS[c.department]) console.warn('Unknown department for ' + c.slug + ': ' + c.department);
    if (!WISHES[c.emotion]) console.warn('Unknown emotion for ' + c.slug + ': ' + c.emotion);
    return { n: i + 1, slug: c.slug, brand: c.brand, archetype: c.archetype, dept: c.department, wish: c.emotion,
      feeling: c.feeling, desc: c.description, prop: c.prop, palette: c.palette || [],
      q: c.questionBreak ? c.questionBreak.replace(/\s*\|\s*/, ' | ').replace(/\s*\/\s*/g, ' / ') : split(c.question), qPlain: c.question };
  });
})();
