// Hero demo: the same booking model as the engineering lab.
import { bookingModel } from './lab/models.mjs';

const SEATS = 3;
const form = document.querySelector('[data-race]');

if (form) {
  const find = name => form.querySelector(`[data-race-${name}]`);
  const count = find('count'), board = find('board'), seats = find('seats');
  const label = find('label'), extra = find('extra'), result = find('result');
  const people = n => (n === 1 ? '1 person' : `${n} people`);
  const token = n => { const li = document.createElement('li'); li.textContent = n; return li; };

  const render = () => {
    const contenders = form.elements.people.valueAsNumber;
    const serialized = form.elements.mode.value === 'safe';
    const { accepted, rejected, oversold } = bookingModel({ capacity: SEATS, contenders, serialized });
    const seated = Math.min(SEATS, accepted);
    const left = oversold || rejected;

    count.textContent = contenders;
    seats.replaceChildren(...Array.from({ length: SEATS }, (_, i) => token(i < seated ? i + 1 : '')));
    extra.replaceChildren(...Array.from({ length: left }, (_, i) => token(SEATS + i + 1)));
    label.textContent = oversold ? 'Booked, but no seat exists' : rejected ? 'Told the event is full' : 'Nobody left out';
    board.dataset.state = oversold ? 'oversold' : 'ok';
    result.textContent = oversold
      ? `${accepted} bookings confirmed for ${SEATS} seats. ${people(oversold)} will turn up to nothing.`
      : rejected
        ? `${SEATS} bookings confirmed for ${SEATS} seats. ${people(rejected)} got a clear no.`
        : `${accepted} of ${SEATS} seats booked. Too few people to cause a race.`;
  };

  form.addEventListener('input', render);
  form.addEventListener('submit', event => event.preventDefault());
  render();
}
