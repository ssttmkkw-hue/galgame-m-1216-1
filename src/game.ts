import { beats, events, places, type Answer, type Place } from './story.ts'

import { collected, evidencePairs, inferences, pairOf, paths } from './deduction.ts'

export type Game = {
  version: 2
  deductions: string[]
  done: string[]
  visited: Place[]
  place?: Place
  active?: string
  line: number
  answers: Answer
}
export const fresh = (): Game => ({
  version: 2,
  deductions: [],
  place: undefined,
  done: [],
  visited: [],
  active: 'intro',
  line: 0,
  answers: {},
})
export const complete = (g: Game, id: string) => g.done.includes(id)
export const chapter = (g: Game) => ['intro', 'order', 'split', 'end'].filter((k) => complete(g, k)).length
export const days = (g: Game) => 365 - Number(complete(g, 'order')) - Number(complete(g, 'split'))
export const memories = (g: Game) => g.done.filter((k) => events[k].memory)
export const bond = (g: Game) => ['初识', '同行', '默契', '信赖'][Math.min(3, memories(g).length)]
export const available = (g: Game, id: string) =>
  !!events[id] &&
  !complete(g, id) &&
  (id !== 'end' || !!g.answers.verdict) &&
  (events[id].needs ?? []).every((k) => complete(g, k)) &&
  (id === 'intro' || (complete(g, 'intro') && !complete(g, 'end')))
export const at = (g: Game, p: Place) =>
  Object.keys(events).filter((id) => events[id].place === p && available(g, id))
export const advancesDay = (id: string) => id === 'order' || id === 'split'

export const puzzles = {
  ticket: {
    prompt: '车票上的油墨全被雨水洗掉了。拖动滑块，让灯光斜着照过票面，找出打票机留下的时间。',
    keys: [],
    solution: [31],
    hint: '慢慢转到一半左右。看见金色字迹时，先别动。',
  },
  order: {
    prompt: '从出站到事故，按时间先后排列三件证物。',
    keys: ['收银小票 · 18:16', '出站印记 · 18:14', '求救电话 · 18:17'],
    solution: [1, 0, 2],
    hint: '车票最早。最后一通电话响起时，事故已经发生。',
  },
  tape: {
    prompt: '按旧线的下行音序，唤醒唱机里的磁带。',
    keys: ['低', '中', '高'],
    solution: [1, 2, 0],
    hint: '燕子从中间出发，先往高处飞，最后落到低处。',
  },
  split: {
    prompt: '目击记录写着「男子从天桥冲下，黑猫在路面」。第三声铃时，按我、她的顺序，各自记得看见了什么？',
    keys: ['俯视银边伞面', '仰望红色伞骨', '平视车站时钟'],
    solution: [1, 0],
    hint: '只看两份证词。我的视线贴近路面，她记得从上往下看。',
  },
}
export type Puzzle = keyof typeof puzzles
export function solved(id: Puzzle, keys: number[]) {
  if (id === 'ticket') return keys.length === 1 && Math.abs(keys[0] - 31) <= 5
  const solution = puzzles[id].solution
  return keys.length === solution.length && solution.every((k, i) => keys[i] === k)
}
export function visit(g: Game, p?: Place) {
  if (g.active || !complete(g, 'intro') || complete(g, 'end')) return
  g.place = p
  if (p && !g.visited.includes(p)) g.visited.push(p)
}
export function begin(g: Game, id: string, keys: number[] = []) {
  if (g.active || !available(g, id) || (events[id].place && events[id].place !== g.place)) return false
  if (id in puzzles && !solved(id as Puzzle, keys)) return false
  g.active = id
  g.line = 0
  return true
}
export function cancel(g: Game) {
  if (!g.active || g.active === 'intro') return
  if (g.active === 'end') delete g.answers.verdict
  delete g.answers[g.active]
  g.active = undefined
  g.line = 0
}
export function advance(g: Game, choice?: number, confirm = false) {
  const id = g.active
  if (!id) return
  if (g.line + 1 < beats(id, g.answers).length) {
    g.line++
    return
  }
  if (events[id].options && !g.answers[id]) {
    if (choice !== 0 && choice !== 1) return
    g.answers[id] = String(choice)
    g.line++
    return
  }
  if (advancesDay(id) && !confirm) return
  g.done.push(id)
  g.answers[id] ??= 'done'
  g.line = 0
  g.active = undefined
  if (advancesDay(id)) g.place = undefined
}
export function goal(g: Game): string {
  if (!complete(g, 'intro')) return '开学第一天 · 放学回家'
  if (complete(g, 'end')) return '第一幕已完成'
  if (complete(g, 'umbrella')) return '进入逻辑殿堂，推理她的身份'
  if (complete(g, 'split')) return '去星见天桥取回蓝伞'
  if (available(g, 'split')) return '打开线索板，比对两份证词'
  if (complete(g, 'tape'))
    return (
      '分别记录所见 · ' +
      ['mine', 'hers']
        .filter((k) => !complete(g, k))
        .map((k) => places[events[k].place!])
        .join('、')
    )
  if (complete(g, 'score')) return '去灯下书房，按下三声铃'
  if (complete(g, 'order')) return '去月见坂站查找旧线报站谱'
  if (available(g, 'order')) return '打开线索板，还原事故时间线'
  return '找齐三条时间记录 · ' + ['ticket', 'receipt', 'call'].filter((k) => complete(g, k)).length + ' / 3'
}

export function infer(g: Game, selection: string[]) {
  if (g.active || !complete(g, 'umbrella') || complete(g, 'end')) return
  const evidence = collected(g.done)
  const id = pairOf(evidencePairs, selection)
  if (!id || !inferences[id].evidence.every((key) => evidence.includes(key))) return
  if (!g.deductions.includes(id)) g.deductions.push(id)
  return id
}

export function conclude(g: Game, selection: string[]) {
  const id = pairOf(paths, selection)
  if (
    !id ||
    g.active ||
    !complete(g, 'umbrella') ||
    complete(g, 'end') ||
    !paths[id].every((key) => g.deductions.includes(key))
  )
    return false
  g.answers.verdict = id
  return begin(g, 'end')
}

export function reconsider(g: Game) {
  if (g.active || g.done.at(-1) !== 'end') return
  g.done.pop()
  delete g.answers.end
  delete g.answers.verdict
}

// v1 had a single ending event covering the umbrella and the appointment.
type OldGame = Omit<Game, 'version' | 'deductions'> & { version: 1 }
export function restore(data: Game | OldGame): Game | undefined {
  if (
    !data ||
    (data.version !== 1 && data.version !== 2) ||
    (data.version === 2 && !Array.isArray(data.deductions)) ||
    !Array.isArray(data.done) ||
    !Array.isArray(data.visited) ||
    !data.answers ||
    typeof data.answers !== 'object' ||
    !Number.isInteger(data.line) ||
    data.line < 0
  )
    return
  if (data.version === 1) {
    const ending = data.done.includes('end') || data.active === 'end'
    const answers = { ...data.answers }
    delete answers.end
    return restore({
      ...data,
      version: 2,
      deductions: [],
      answers,
      done: data.done.filter((id) => id !== 'end'),
      active: ending ? undefined : data.active,
      line: ending || !data.active || !events[data.active]?.memory ? 0 : data.line,
    })
  }
  const g = fresh()
  g.active = undefined
  for (const p of data.visited) {
    if (!Object.hasOwn(places, p)) return
    if (!g.visited.includes(p)) g.visited.push(p)
  }
  if (data.place !== undefined && !g.visited.includes(data.place)) return
  g.place = data.place
  for (const id of [...data.done, ...(data.active === undefined ? [] : [data.active])]) {
    if (id === 'end') {
      const verdict = data.answers.verdict
      if (!Object.hasOwn(paths, verdict) || !paths[verdict].every((k) => g.deductions.includes(k))) return
      g.answers.verdict = verdict
    }
    if (typeof id !== 'string' || !Object.hasOwn(events, id) || !available(g, id)) return
    const active = g.done.length === data.done.length
    const answer = data.answers[id]
    if (events[id].options && (answer === '0' || answer === '1')) g.answers[id] = answer
    else if (!active && !events[id].options) g.answers[id] = 'done'
    else if (!active || answer !== undefined) return
    if (active) {
      if (data.line >= beats(id, g.answers).length || (events[id].place && events[id].place !== g.place))
        return
      g.active = id
      g.line = data.line
    } else {
      g.done.push(id)
      if (id === 'umbrella') {
        for (const key of data.deductions) {
          if (
            typeof key !== 'string' ||
            !Object.hasOwn(inferences, key) ||
            !infer(g, inferences[key].evidence)
          )
            return
        }
      }
    }
  }
  if (g.deductions.length !== data.deductions.length || (!g.active && !complete(g, 'intro'))) return
  return g
}
