const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function startGame() {
  const ids = [
    'budget',
    'approval',
    'air',
    'event-title',
    'event-desc',
    'btn-choice1',
    'btn-choice2',
  ];
  const elements = Object.fromEntries(
    ids.map((id) => [id, { innerText: '', style: { display: '' } }]),
  );
  const choices = { style: { display: '' } };
  const document = {
    getElementById(id) {
      return elements[id];
    },
    querySelector(selector) {
      assert.equal(selector, '.choices');
      return choices;
    },
  };

  const source = fs.readFileSync('script.js', 'utf8');
  const context = { document };
  vm.runInNewContext(source, context, { filename: 'script.js' });

  return { context, elements, choices };
}

test('initializes the city indicators and first event', () => {
  const { elements } = startGame();

  assert.equal(elements.budget.innerText, 50);
  assert.equal(elements.approval.innerText, 50);
  assert.equal(elements.air.innerText, 50);
  assert.match(elements['event-title'].innerText, /โรงงานปล่อยควันดำ/);
  assert.equal(elements['btn-choice1'].innerText, 'สั่งปรับและสั่งปิดชั่วคราว!');
});

test('applies a decision and advances to the next event', () => {
  const { context, elements } = startGame();

  context.makeChoice(0);

  assert.equal(elements.budget.innerText, 60);
  assert.equal(elements.approval.innerText, 60);
  assert.equal(elements.air.innerText, 70);
  assert.match(elements['event-title'].innerText, /ปัญหาจราจรติดขัด/);
});

test('shows the completion state after all events', () => {
  const { context, elements, choices } = startGame();

  context.makeChoice(0);
  context.makeChoice(0);

  assert.match(elements['event-title'].innerText, /จบเกม/);
  assert.equal(choices.style.display, 'none');
});
