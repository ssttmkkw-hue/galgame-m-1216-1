import test from 'node:test'
import assert from 'node:assert/strict'
import { collected, inferences, paths } from '../src/deduction.ts'
import { beats, events, places, verdicts } from '../src/story.ts'
import {
  fresh,
  infer,
  conclude,
  advance,
  available,
  begin,
  cancel,
  visit,
  days,
  chapter,
  memories,
  bond,
  restore,
  puzzles,
  solved,
} from '../src/game.ts'

function play(g, id, choice = 0) {
  if (id !== 'intro' && id !== 'end') {
    visit(g, events[id].place)
    assert.ok(begin(g, id, puzzles[id]?.solution), id)
  }
  let remaining = 100
  while (g.active && remaining--) {
    assert.deepEqual(restore(JSON.parse(JSON.stringify(g))), g)
    advance(g, choice, true)
  }
  assert.ok(g.done.includes(id))
}
function run(...ids) {
  const g = fresh()
  for (const id of ['intro', ...ids]) play(g, id)
  return g
}
const opening = ['ticket', 'call', 'receipt']
const middle = [...opening, 'order', 'score', 'tape']
test('prologue shows transformation, blocks travel until the contract', () => {
  const g = fresh()
  assert.ok(beats('intro', {}).some((line) => line.art === 'witch'))
  visit(g, 'river')
  assert.equal(g.place, undefined)
  assert.equal(begin(g, 'call'), false)
  play(g, 'intro')
  assert.equal(chapter(g), 1)
})
test('all five locations are revisitable, exploration and cancellation are free', () => {
  const g = run()
  for (const p of Object.keys(places)) {
    visit(g, p)
    visit(g)
  }
  visit(g, 'store')
  begin(g, 'coffee')
  for (let i = 0; i < beats('coffee', {}).length; i++) advance(g, 1)
  assert.equal(g.answers.coffee, '1')
  cancel(g)
  assert.ok(available(g, 'coffee'))
  assert.equal(g.answers.coffee, undefined)
  assert.equal(days(g), 365)
  assert.equal(g.visited.length, 5)
})
test('evidence works out of order, cannot be duplicated or bypassed', () => {
  const g = run('receipt', 'ticket')
  assert.ok(!available(g, 'order'))
  assert.ok(!begin(g, 'score'))
  play(g, 'call')
  assert.ok(available(g, 'order'))
  assert.ok(!begin(g, 'call'))
  assert.ok(!begin(g, 'order', [0, 1, 2]))
  assert.ok(begin(g, 'order', [1, 0, 2]))
  for (let i = 0; i < 30; i++) advance(g)
  assert.equal(days(g), 365)
  advance(g, undefined, true)
  assert.equal(days(g), 364)
})
test('each puzzle requires the complete solution and tolerates retries', () => {
  for (const [name, puzzle] of Object.entries(puzzles)) {
    assert.ok(!solved(name, []))
    assert.ok(
      !solved(
        name,
        puzzle.solution.map((key) => key + 10),
      ),
    )
    assert.ok(solved(name, puzzle.solution))
  }
})
test('both witness orders unlock the discrepancy and both endings are reachable', () => {
  for (const choice of [0, 1]) {
    const g = run(...middle)
    play(g, choice ? 'mine' : 'hers')
    assert.ok(!available(g, 'split'))
    play(g, choice ? 'hers' : 'mine')
    play(g, 'split')
    assert.equal(days(g), 363)
    play(g, 'umbrella')
    assert.equal(begin(g, 'end'), false)
    assert.equal(infer(g, ['echo', 'note']), 'wish')
    assert.equal(infer(g, ['split', 'thread']), 'before')
    assert.ok(conclude(g, ['wish', 'before']))
    play(g, 'end', choice)
    assert.equal(chapter(g), 4)
    assert.equal(g.answers.end, String(choice))
    assert.ok(!available(g, 'page'))
  }
})
test('daily events change trust, responses and the ending', () => {
  const g = run('page', 'ribbon', 'bell', 'stone')
  play(g, 'coffee', 1)
  assert.equal(memories(g).length, 5)
  assert.equal(bond(g), '信赖')
  assert.match(events.end.script({ ...g.answers, verdict: 'mirror' }), /热饮/)
  assert.match(
    beats('end', { ...g.answers, end: '0', verdict: 'mirror' })
      .map((b) => b.text)
      .join(''),
    /回了两下/,
  )
  assert.equal(days(g), 365)
})
test('invalid versions, impossible completion order and corrupt cursors are rejected', () => {
  const g = run()
  for (const bad of [
    null,
    { ...g, version: 3 },
    { ...g, done: ['split'] },
    { ...g, active: 'call', place: 'river', visited: ['river'], line: 999 },
    { ...g, active: 'xyz' },
  ])
    assert.equal(restore(bad), undefined)
})
const thirdNight = [...middle, 'hers', 'mine', 'split']
test('the school letter precedes the accident and its echo is only obtained on night three', () => {
  const opening = beats('intro', {})
  const accident = opening.findIndex((l) => l.flash)
  assert.ok(opening.slice(0, accident).some((l) => l.art === 'school' && l.text.includes('群马县')))
  assert.ok(opening.slice(0, accident).some((l) => l.art === 'crossing'))
  const g = run(...thirdNight)
  assert.ok(collected(g.done).includes('note'))
  assert.ok(!collected(g.done).includes('echo'))
  assert.equal(infer(g, ['note', 'echo']), undefined)
  play(g, 'umbrella')
  assert.equal(collected(g.done).length, 13)
})
test('reasoning is order independent and all three theories reach both appointments', () => {
  for (const [id, keys] of Object.entries(paths))
    for (const choice of [0, 1]) {
      const g = run(...thirdNight, 'umbrella')
      assert.equal(infer(g, ['note', 'note']), undefined)
      assert.equal(infer(g, ['ticket', 'thread']), undefined)
      assert.equal(conclude(g, keys), false)
      for (const key of keys) {
        const pair = inferences[key].evidence
        assert.equal(infer(g, [...pair].reverse()), key)
        assert.equal(infer(g, pair), key)
      }
      assert.equal(g.deductions.length, 2)
      assert.equal(conclude(g, [keys[0], keys[0]]), false)
      assert.ok(conclude(g, [...keys].reverse()))
      assert.equal(g.answers.verdict, id)
      assert.ok(events.end.script(g.answers).includes(verdicts[id].dialogue))
      assert.equal(restore({ ...g, deductions: [] }), undefined)
      cancel(g)
      assert.equal(g.answers.verdict, undefined)
      assert.equal(days(g), 363)
      assert.ok(conclude(g, keys))
      play(g, 'end', choice)
      assert.deepEqual(restore(g), g)
    }
})
test('v1 saves retain completed investigations and replay the revised finale', () => {
  const g = run(...thirdNight, 'coffee')
  const migrated = restore({
    ...g,
    version: 1,
    place: 'bridge',
    done: [...g.done, 'end'],
    answers: { ...g.answers, end: '0' },
  })
  assert.equal(migrated.version, 2)
  assert.equal(migrated.answers.coffee, '0')
  assert.equal(migrated.answers.end, undefined)
  assert.equal(available(migrated, 'umbrella'), true)
  assert.equal(restore({ ...fresh(), version: 1, line: 33 }).line, 0)
})
