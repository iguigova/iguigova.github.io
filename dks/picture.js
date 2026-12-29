/* Draws each label's line on a wide stage, and its pin on a narrow one, from
   the two points the label states: --x --y, where its line leaves it, and
   data-at, the part it names. A page holds any number of stages, and a stage
   any number of objects. A classic script in a block, not a module, so a page
   opened from disk runs it too. Load it with defer. */
{
  const SVG = 'http://www.w3.org/2000/svg';
  const DOT_RADIUS = 2.5;
  const EDGE = 1.5;

  const stated = (el, name) => parseFloat(el.style.getPropertyValue(name));
  const target = (label) => label.dataset.at.split(' ').map(Number);
  const percent = (value) => `${value}%`;

  const shape = (name, attributes) => {
    const el = document.createElementNS(SVG, name);
    Object.entries(attributes).forEach(([key, value]) => el.setAttribute(key, value));
    return el;
  };

  // The edge is the same line and dot, wider and in white, drawn underneath, so
  // the leader shows on a dark object too.
  const leader = (label) => {
    const [x2, y2] = target(label).map(percent);
    const line = { x1: percent(stated(label, '--x')), y1: percent(stated(label, '--y')), x2, y2 };
    const dot = { cx: x2, cy: y2 };
    return [
      shape('line', { ...line, class: 'edge' }),
      shape('circle', { ...dot, r: DOT_RADIUS + EDGE, class: 'edge' }),
      shape('line', line),
      shape('circle', { ...dot, r: DOT_RADIUS }),
    ];
  };

  const addLeaders = (stage, labels) => {
    const svg = shape('svg', { class: 'leaders', 'aria-hidden': 'true' });
    svg.append(...labels.flatMap(leader));
    stage.querySelector('.labels').before(svg);
  };

  // An object's box in % of the stage, as the wide layout places it. Its height
  // comes from its own proportions, which are the same in both layouts.
  const placed = (ratio) => (object) => {
    const width = stated(object, '--w');
    const height = width * (object.offsetHeight / object.offsetWidth) * ratio;
    return { object, left: stated(object, '--x'), top: stated(object, '--y'), width, height };
  };

  const outside = (at, start, length) => Math.max(start - at, 0, at - start - length);
  const distance = ([x, y]) => (box) =>
    Math.hypot(outside(x, box.left, box.width), outside(y, box.top, box.height));

  const nearest = (point, boxes) => {
    const away = distance(point);
    return boxes.reduce((best, box) => (away(box) < away(best) ? box : best));
  };

  const addPin = (boxes) => (label, i) => {
    const [x, y] = target(label);
    const box = nearest([x, y], boxes);
    const pin = document.createElement('span');
    pin.className = `pin ${label.className}`;
    pin.setAttribute('aria-hidden', 'true');
    pin.textContent = i + 1;
    pin.style.left = percent(((x - box.left) / box.width) * 100);
    pin.style.top = percent(((y - box.top) / box.height) * 100);
    box.object.append(pin);
  };

  const addPins = (stage, labels) => {
    const ratio = parseFloat(getComputedStyle(stage).getPropertyValue('--ratio'));
    labels.forEach(addPin([...stage.querySelectorAll('.object')].map(placed(ratio))));
  };

  document.querySelectorAll('.stage:has(> .labels)').forEach((stage) => {
    const labels = [...stage.querySelectorAll('.labels li')];
    addLeaders(stage, labels);
    addEventListener('load', () => addPins(stage, labels));
  });
  document.querySelector('.print')?.addEventListener('click', () => print());
}
