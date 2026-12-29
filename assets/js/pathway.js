// Draws the arcs between care events in the home page illustration.
(function () {
  // weights[i][j]: how much event i draws on earlier event j. Illustrative values.
  const weights = [
    [],
    [1],
    [0.25, 0.75],
    [0.8, 0.1, 0.1],
    [0.1, 0.35, 0.5, 0.05],
    [0.05, 0.3, 0.2, 0.02, 0.43],
    [0.05, 0.15, 0.1, 0.02, 0.2, 0.48],
    [0.04, 0.12, 0.14, 0.01, 0.21, 0.27, 0.21]
  ];
  const root = document.querySelector('.sequence');
  if (!root) return;
  const svg = root.querySelector('svg');
  const buttons = [...root.querySelectorAll('button')];
  const names = buttons.map(b => b.firstChild.textContent.trim());
  const readout = document.querySelector('.readout');
  let selected = buttons.length - 1;

  function draw() {
    const box = root.getBoundingClientRect();
    const vertical = getComputedStyle(root).getPropertyValue('--vertical').trim() === '1';
    svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    svg.replaceChildren();
    const at = buttons.map(b => {
      const r = b.getBoundingClientRect();
      return vertical
        ? { x: r.left - box.left, y: r.top - box.top + r.height / 2 }
        : { x: r.left - box.left + r.width / 2, y: r.top - box.top };
    });
    const span = buttons.length - 1;
    weights[selected].forEach((w, j) => {
      const a = at[j], b = at[selected];
      const reach = (selected - j) / span;
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      // Cubic curves peak at 3/4 of the control-point distance.
      const depth = (0.2 + 0.8 * reach) * (vertical ? a.x : a.y) * 1.25;
      path.setAttribute('d', vertical
        ? `M${a.x},${a.y} C${a.x - depth},${a.y} ${b.x - depth},${b.y} ${b.x},${b.y}`
        : `M${a.x},${a.y} C${a.x},${a.y - depth} ${b.x},${b.y - depth} ${b.x},${b.y}`);
      path.setAttribute('stroke-width', (1 + w * 22).toFixed(1));
      path.setAttribute('opacity', (0.35 + Math.min(w * 1.6, 0.6)).toFixed(2));
      svg.append(path);
    });
  }

  function select(i) {
    selected = i;
    buttons.forEach((b, j) => {
      b.setAttribute('aria-pressed', j === i);
      b.classList.toggle('later', j > i);
    });
    const row = weights[i];
    if (!row.length) {
      readout.textContent = `“${names[i]}” comes first, so there is nothing earlier to draw on.`;
    } else if (row.length === 1) {
      readout.textContent = `“${names[i]}” has only “${names[0]}” to draw on.`;
    } else {
      const top = names[row.indexOf(Math.max(...row))];
      const low = names[row.lastIndexOf(Math.min(...row))];
      readout.textContent = `“${names[i]}” draws most on “${top}” and least on “${low}”.`;
    }
    draw();
  }

  buttons.forEach((b, i) => b.addEventListener('click', () => select(i)));
  document.querySelectorAll('.needs-js').forEach(el => { el.hidden = false; });
  select(selected);
  new ResizeObserver(draw).observe(root);
  if (document.fonts) document.fonts.ready.then(draw);
})();

// Open a project when the page is reached through a link to it.
(function () {
  function openTarget() {
    const el = location.hash && document.getElementById(location.hash.slice(1));
    if (el && el.tagName === 'DETAILS') { el.open = true; el.scrollIntoView(); }
  }
  addEventListener('hashchange', openTarget);
  openTarget();
})();
