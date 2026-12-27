// Everything on strings answers the visitor's hand: a sprung hand with a damped pendulum under it.
const hands = document.querySelectorAll<HTMLElement>('.rig');
const hanging = document.querySelectorAll<HTMLElement>('.hang');

if (hanging.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let target = 0, place = 0, speed = 0, angle = 0, spin = 45;
  let last = 0, running = false;

  const step = (now: number) => {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    const pull = (target - place) * 34 - speed * 8;
    speed += pull * dt;
    place += speed * dt;
    spin += (-angle * 22 - spin * 1.5 - pull * 5) * dt;
    angle = Math.max(-16, Math.min(16, angle + spin * dt));
    for (const hand of hands) hand.style.translate = `${place * 4}% 0`;
    // The book is large and sits beside the links, so it moves less than the men.
    for (const item of hanging) item.style.rotate = `${angle * (item.closest('.rig, .cover') ? .35 : .8)}deg`;
    running = Math.abs(target - place) + Math.abs(speed) + Math.abs(angle) + Math.abs(spin) > .05;
    if (running) requestAnimationFrame(step);
  };
  const wake = () => {
    if (running) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(step);
  };

  wake();
  addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    target = event.clientX / innerWidth * 2 - 1;
    wake();
  }, { passive: true });
  let from = scrollY;
  addEventListener('scroll', () => {
    spin += Math.max(-14, Math.min(14, (scrollY - from) * .12));
    from = scrollY;
    wake();
  }, { passive: true });
}
