import assert from 'node:assert/strict';
import test from 'node:test';
import { formatCurrency, formatDate } from '../lib/format.js';

test('formats currency with the existing Portuguese decimal and grouping rules', () => {
  assert.equal(formatCurrency(0), 'R$ 0,00');
  assert.equal(formatCurrency('12.3'), 'R$ 12,30');
  assert.equal(formatCurrency(1234567.891), 'R$ 1.234.567,891');
  assert.equal(formatCurrency('-12.34'), 'R$ -12,34');
  assert.equal(formatCurrency(undefined), 'R$ 0,00');
});

test('formats dates in the runtime time zone and preserves missing and invalid values', () => {
  assert.equal(formatDate(undefined), '—');
  assert.equal(formatDate(''), '—');
  assert.equal(formatDate('invalid'), 'Invalid Date');

  for (const timestamp of ['2026-01-01T00:15:00Z', '2026-07-01T12:30:00Z']) {
    const date = new Date(timestamp);
    assert.equal(formatDate(date), date.toLocaleString('pt-BR', {
      day: '2-digit', month: '2-digit', year: '2-digit',
      hour: '2-digit', minute: '2-digit',
    }));
  }
});

test('reuses a single Intl formatter of each kind across calls', async (t) => {
  const constructors = ['DateTimeFormat', 'NumberFormat'];
  const constructions = [];

  for (const name of constructors) {
    const original = Intl[name];
    t.after(() => { Intl[name] = original; });
    Intl[name] = new Proxy(original, {
      construct(target, args) {
        constructions.push(name);
        return Reflect.construct(target, args);
      },
    });
  }

  const fresh = await import('../lib/format.js?track-constructors');
  for (let i = 1; i <= 5; i++) {
    fresh.formatCurrency(i);
    fresh.formatDate(new Date(2026, 0, i));
  }

  assert.deepEqual(constructions.sort(), constructors);
});
