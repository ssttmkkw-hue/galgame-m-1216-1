import { events, type clues } from './story.ts'

export type Clue = keyof typeof clues
type Inference = {
  evidence: [Clue, Clue]
  title: string
  reasoning: string
  hint: string
}
export const inferences: Record<string, Inference> = {
  before: {
    evidence: ['thread', 'split'],
    title: '在契约之前',
    reasoning: '铃响时我们已交换了视线。她在撞车后才结契，光靠契约解释不了这段记忆。',
    hint: '把第一次看见对方视角的时刻，跟契约成立的时刻比一比。',
  },
  wish: {
    evidence: ['note', 'echo'],
    title: '只有我知道的座位',
    reasoning: '她接上了信里没念出来的那半句。我们共享的或许还有我独自在教室里的记忆。',
    hint: '她接上的那句话，最早被我写在了哪里？',
  },
  trace: {
    evidence: ['tape', 'letter'],
    title: '北口的两个月牙',
    reasoning: '磁带盒和寄存单上的针孔能对上。呼唤她的人可能也知道十七号柜里放了什么。',
    hint: '哪两件实物上有一模一样的针孔？',
  },
}
export const paths: Record<string, [string, string]> = {
  mirror: ['before', 'wish'],
  reunion: ['before', 'trace'],
  archive: ['wish', 'trace'],
}

export function collected(done: string[]): Clue[] {
  return done.flatMap((id) => {
    const { clue, extra } = events[id]
    return clue ? (extra ? [clue, extra] : [clue]) : []
  })
}

export function pairOf(pairs: Record<string, [string, string]>, selection: string[]) {
  if (selection.length !== 2) return
  return Object.keys(pairs).find((id) => pairs[id].every((key) => selection.includes(key)))
}
export const evidencePairs = Object.fromEntries(
  Object.entries(inferences).map(([key, value]) => [key, value.evidence]),
)
