import test from 'node:test'
import assert from 'node:assert/strict'
import { dayAt, lessonFor } from '../public/data.js'
import { branches, prerequisite, topics } from '../public/course.js'
import * as calc from '../tools/finance.js'

// Independent inputs taken from the first seven published challenge prompts.
const cases = [
  ['breakEven', 240, 20],
  ['margin', 300, 225],
  ['unitPrice', 21, 12],
  ['change', 40, 52],
  ['contribution', 18, 7, 1],
  ['runway', 1200, 100, 340],
  ['weightedPrice', 20, 9, 10, 15]
]
cases.forEach(([name, ...values], day) => {
  const lesson = lessonFor(day)
  test(lesson.title, () => assert.equal(calc[name](...values), lesson.answer))
})

test('rounding down a fraction of a cent can miss break-even', () => {
  assert.equal(calc.breakEven(10, 3), 3.34)
  assert.equal(calc.breakEven(0.29, 1), 0.29)
})
test('losses and declines retain their signs', () => {
  assert.equal(calc.margin(100, 120), -20)
  assert.equal(calc.change(80, 60), -25)
})
test('cash lasts indefinitely under constant nonnegative net flow', () => {
  assert.equal(calc.runway(10, 50, 50), Infinity)
  assert.equal(calc.runway(10, 60, 50), Infinity)
})
test('invalid quantities and undefined ratios fail explicitly', () => {
  for (const fn of [() => calc.unitPrice(1, 0.5), () => calc.margin(0, 1),
    () => calc.change(0, 3), () => calc.runway(NaN, 1, 2), () => calc.breakEven(1.001, 2)])
    assert.throws(fn, RangeError)
})
test('each branch shares the opening skill and advances independently', () => {
  assert.equal(topics.length, 1 + branches.length * 4)
  assert.equal(prerequisite(0, new Set()), null)
  for (let n = 1; n < topics.length; n++) {
    assert.equal(prerequisite(n, new Set()), 0)
    const done = new Set([0])
    for (let i = n - (n - 1) % 4; i < n; i++) {
      assert.equal(prerequisite(n, done), i)
      done.add(i)
    }
    assert.equal(prerequisite(n, done), null)
  }
})
test('daily rollover follows Eastern midnight in winter and summer', () => {
  for (const stamp of ['2026-12-05T05:00:00Z', '2027-07-01T04:00:00Z']) {
    const t = Date.parse(stamp)
    assert.equal(dayAt(new Date(t)), dayAt(new Date(t - 1)) + 1)
  }
})
test('first year of scheduled prompts has finite answers and worked solutions', () => {
  for (let day = 0; day < 365; day++) {
    const lesson = lessonFor(day)
    assert.ok(lesson.scenario && lesson.solution && Number.isFinite(lesson.answer), String(day))
  }
})
