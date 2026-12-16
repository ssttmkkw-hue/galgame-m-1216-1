import test from 'node:test'
import assert from 'node:assert/strict'
import { beats, events, places } from '../src/story.ts'
import {
  fresh,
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
  if (id !== 'intro') {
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
  assert.match(events.end.script(g.answers), /热饮/)
  assert.match(
    beats('end', { ...g.answers, end: '0' })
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
    { ...g, version: 2 },
    { ...g, done: ['split'] },
    { ...g, active: 'call', place: 'river', visited: ['river'], line: 999 },
    { ...g, active: 'xyz' },
  ])
    assert.equal(restore(bad), undefined)
})
