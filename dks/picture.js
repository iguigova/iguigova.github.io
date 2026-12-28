/* Draws each label's line on the wide stage, and its pin on the narrow one,
   from the one point the label states in data-at. A classic script in a block,
   not a module, so a page opened from disk runs it too. Load it with defer. */
{
  const LABEL_WIDTH = 18;
  const LABEL_MIDLINE = 1.3;
  const LEADER_GAP = 0.8;
  const SVG = 'http://www.w3.org/2000/svg';
  const stage = document.querySelector('.stage');
  const object = stage.querySelector('.object');
  const labels = [...stage.querySelectorAll('.labels li')];
  const stated = (el, name) => parseFloat(el.style.getPropertyValue(name));
  const target = (label) => label.dataset.at.split(' ').map(Number);

  const addLeader = (svg, label) => {
    const [x, y] = target(label);
    const from = stated(label, '--x');
    const width = stated(label, '--w') || LABEL_WIDTH;
    const before = from < x;
    const line = document.createElementNS(SVG, 'line');
    const ends = {
      x1: before ? from + width + LEADER_GAP : from - LEADER_GAP,
      y1: stated(label, '--y') + LABEL_MIDLINE,
      x2: x,
      y2: y,
    };
    label.classList.toggle('before', before);
    Object.entries(ends).forEach(([end, at]) => line.setAttribute(end, `${at}%`));
    svg.append(line);
  };

  const addPin = (label, i) => {
    const [x, y] = target(label);
    const ratio = parseFloat(getComputedStyle(stage).getPropertyValue('--ratio'));
    const width = stated(object, '--w');
    const height = width * (object.offsetHeight / object.offsetWidth) * ratio;
    const pin = document.createElement('span');
    pin.className = 'pin';
    pin.setAttribute('aria-hidden', 'true');
    pin.textContent = i + 1;
    pin.style.left = `${((x - stated(object, '--x')) / width) * 100}%`;
    pin.style.top = `${((y - stated(object, '--y')) / height) * 100}%`;
    object.append(pin);
  };

  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('class', 'leaders');
  svg.setAttribute('aria-hidden', 'true');
  object.after(svg);
  labels.forEach((label) => addLeader(svg, label));
  addEventListener('load', () => labels.forEach(addPin));
  document.querySelector('.print').addEventListener('click', () => print());
}
