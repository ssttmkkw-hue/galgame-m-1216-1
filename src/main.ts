import './style.css'
import {
  createElement,
  Moon,
  Play,
  History,
  BookOpen,
  Settings,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  X,
  ChevronRight,
  ChevronLeft,
  Map,
  NotebookPen,
  Cat,
  Network,
  Save,
  House,
  TrainFront,
  Store,
  Waves,
  BookMarked,
  Footprints,
  Check,
  Search,
  Star,
  FastForward,
  RotateCcw,
  Menu,
  Feather,
  Sparkles,
  ArrowDown,
} from 'lucide'
import { collected, inferences, pairOf, paths, type Clue } from './deduction.ts'
import { verdicts, chapters, places, events, beats, clues, type Art, type Place } from './story.ts'
import {
  type Game,
  type Puzzle,
  fresh,
  chapter,
  complete,
  memories,
  bond,
  days,
  available,
  advance,
  begin,
  visit,
  cancel,
  restore,
  at,
  goal,
  puzzles,
  solved,
  advancesDay,
  infer,
  conclude,
  reconsider,
} from './game.ts'
import { startMusic, volume, tone } from './sound.ts'

declare global {
  interface Window {
    gameArt?: Record<Art, string>
  }
}
const main = document.querySelector('main')!
const dialog = document.querySelector('dialog')!
const scene = document.querySelector<HTMLElement>('#scene')!
const notice = document.querySelector('output')!
const icon = (name: typeof Moon) => createElement(name, { 'aria-hidden': 'true' }).outerHTML
function btn(action: string, label: string, image?: typeof Moon, css = '', disabled = false) {
  return `<button data-action="${action}" class="${css}" ${disabled ? 'disabled' : ''}>${image ? icon(image) : ''}${label}</button>`
}
const round = (action: string, label: string, image: typeof Moon) =>
  `<button class="round" aria-label="${label}" title="${label}" data-action="${action}">${icon(image)}</button>`
let toastTimer = 0
function toast(msg: string) {
  notice.textContent = msg
  clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => (notice.textContent = ''), 3000)
}

const prefix = 'tokyo-blues.'
function read(key: string) {
  try {
    return JSON.parse(localStorage.getItem(prefix + key) ?? 'null')
  } catch {
    return null
  }
}
function write(key: string, value: unknown) {
  try {
    localStorage.setItem(prefix + key, JSON.stringify(value))
  } catch {
    toast('浏览器无法保存，请检查本地存储权限或空间')
  }
}
function setting(key: string, fallback: number) {
  const value = read(key)
  return Number.isInteger(value) && value >= 0 && value <= 100 ? Number(value) : fallback
}
const settings = { speed: setting('speed', 65), volume: setting('volume', 45), mute: !!read('mute') }
const level = () => (settings.mute ? 0 : settings.volume / 100)
const seen = new Set<string>(Array.isArray(read('read')) ? read('read') : [])
function slot(key: string) {
  return restore(read(key)?.game)
}
function save(key = 'auto') {
  if (game) write(key, { game, time: Date.now() })
}
let game: Game | undefined
const g = () => game!
const current = () => beats(g().active!, g().answers)[g().line]
const art = (): Art =>
  !game ? 'bridge' : game.active ? current().art : complete(game, 'end') ? 'bridge' : (game.place ?? 'map')
const soundButton = () =>
  round('mute', settings.mute ? '开启声音' : '静音', settings.mute ? VolumeX : Volume2)
const fullButton = () =>
  document.fullscreenEnabled
    ? round(
        'fullscreen',
        document.fullscreenElement ? '退出全屏' : '全屏',
        document.fullscreenElement ? Minimize : Maximize,
      )
    : ''
const star = '<i class="spark"></i>'
const rule = `<div class="rule">${star}</div>`
const logo = `<div class="logo"><h1 lang="ja">東京ブルース</h1><div class="english">${star} TOKYO BLUES ${star}</div></div>`
function title() {
  const hasSave = !!slot('auto')
  return `<div class="title-tools">${soundButton()}${fullButton()}</div>
    <div class="title-group">${logo}
      <nav class="home-nav">${[
        ['new', '开始游戏', Play],
        ['continue', '继续游戏', History],
        ['slots', '读取存档', BookOpen],
        ['settings', '游戏设置', Settings],
      ]
        .map(([id, text, symbol], i) =>
          btn(
            String(id),
            `<span>${text}</span>${icon(ChevronRight)}`,
            symbol as typeof Moon,
            (hasSave ? i === 1 : i === 0) ? 'primary' : '',
            i === 1 && !hasSave,
          ),
        )
        .join('')}</nav>
    </div>
    <div class="edition">${icon(Moon)} 第一幕 <i></i> 雨夜的契约</div>
    <div class="track"><b><i></i><i></i><i></i><i></i><i></i></b> ${settings.mute ? '静音' : '夜雨 · Nocturne'}</div>`
}
const locations: Record<Place, [number, number, typeof Moon]> = {
  station: [26, 26, TrainFront],
  store: [47, 51, Store],
  river: [77, 29, Waves],
  books: [20, 76, BookMarked],
  bridge: [79, 69, Footprints],
}
function pin(place: Place) {
  const [x, y, img] = locations[place]
  const open = at(g(), place)
  const main = open.some((k) => !events[k].memory)
  const status = main ? '调查' : open.length ? '日常' : g().visited.includes(place) ? '已探索' : '可走访'
  return `<button class="pin ${main ? 'gold' : open.length ? 'blue' : 'quiet'}" data-action="visit:${place}" style="--x:${x}%;--y:${y}%">
    <b>${icon(img)}</b><span>${places[place]}<small>${status}</small></span></button>`
}
const research = () =>
  complete(g(), 'umbrella')
    ? 'hall'
    : available(g(), 'order')
      ? 'order'
      : available(g(), 'split')
        ? 'split'
        : ''
function header(name: string, back = false) {
  const opening = g().active === 'intro'
  return `<header>${back ? round('back', '返回', ChevronLeft) : ''}<div class="location"><small>${opening ? '序章' : '第 ' + (366 - days(g())) + ' 夜'}</small>${name}</div>
  <div class="spacer"></div>${opening ? '' : `<div class="days">${icon(Moon)}<span>契约剩余</span> ${days(g())} 天</div>`}${round('menu', '游戏菜单', Menu)}</header>`
}
function companion() {
  return `<button class="companion" data-action="cat"><i class="portrait ${art() === 'witch' ? 'human' : ''}"></i><span>玛格丽特<small>${art() === 'witch' ? '魔女' : '黑猫'} · ${bond(g())}</small></span></button>`
}
function explore() {
  const p = g().place
  const list = p
    ? Object.keys(events).filter((id) => events[id].place === p && (available(g(), id) || complete(g(), id)))
    : []
  return `${header(p ? places[p] : '月见坂街区', !!p)}
    ${btn(research() === 'hall' ? 'hall' : 'board', goal(g()) + icon(ChevronRight), Network, 'goal ' + (research() ? 'ready' : ''))}
    ${
      p
        ? `<section class="nodes"><small>地点探索　/　${list.filter((k) => complete(g(), k)).length} · ${list.length}</small>
      ${list
        .sort((a, b) => Number(complete(g(), a)) - Number(complete(g(), b)))
        .map((id) => {
          const done = complete(g(), id),
            m = events[id].memory
          return btn(
            done ? 'history:' + id : 'event:' + id,
            `<span>${events[id].title}<small>${done ? '已完成 · 回顾' : m ? '日常 · 可选' : '主线 · 调查'}</small></span>${icon(ChevronRight)}`,
            done ? Check : m ? Feather : Search,
            done ? 'quiet' : m ? 'blue' : 'gold',
          )
        })
        .join('')}
      </section>`
        : `<div class="pins">${Object.keys(locations)
            .map((k) => pin(k as Place))
            .join('')}</div>`
    }
    <footer>${companion()}<div class="spacer"></div>
    ${p ? btn('map', '地图', Map) : ''}${btn('board', '线索板', Network, research() ? 'ready' : '')}${btn('log', '日志', NotebookPen)}${btn('slots', '存档', Save)}</footer>`
}
let typeTimer = 0
let typing = false
function lineKey(i: number) {
  const id = g().active!
  return id + '/' + i + '/' + beats(id, g().answers)[i].text
}
function story() {
  const id = g().active!,
    event = events[id],
    last = g().line === beats(id, g().answers).length - 1
  const { speaker, flash } = current()
  const options = last && event.options && !g().answers[id] ? event.options : undefined
  const confirm = last && advancesDay(id)
  const label = confirm
    ? '休息，前往下一夜 · −1 天'
    : last
      ? id === 'intro'
        ? '展开街区地图'
        : id === 'end'
          ? '第一幕 · 终'
          : '记录发现'
      : ''
  return `${flash ? '<div class="flash"></div>' : ''}${header(event.title, id !== 'intro')}
  <section class="vn">
    <div class="choices" hidden>${options?.map((x, i) => btn('choose:' + i, x, Star)).join('') ?? ''}</div>
    <div class="textbox">
      <div class="speaker">${star} ${speaker || '独白'} <i></i></div>
      <button class="line" data-action="next"><span></span></button>
      <div class="controls">
      ${btn('prev', '上句', ChevronLeft, '', !g().line)}
      ${btn('skip', '跳过已读', FastForward, '', !seen.has(lineKey(g().line)) && !seen.has(lineKey(Math.min(g().line + 1, beats(id, g().answers).length - 1))))}
      ${btn('log', '日志', NotebookPen)}${id === 'intro' ? '' : btn('cat', '同行', Cat)}
      <div class="spacer"></div>
      ${options ? '' : btn(confirm ? 'night' : 'next', label, label ? ChevronRight : ArrowDown, 'advance')}
      </div>
    </div>
  </section>`
}
function finishText() {
  clearInterval(typeTimer)
  typing = false
  main.querySelector('.line span')!.textContent = current().text
  main.querySelector<HTMLElement>('.choices')!.hidden = false
  main.querySelector('.advance')?.classList.remove('invisible')
  seen.add(lineKey(g().line))
  write('read', [...seen])
}
function typeText() {
  const { text, flash } = current()
  if (flash) {
    tone(90, 2, 0.3)
    tone(72, 1, 0.23, 0.6)
  }
  if (settings.speed >= 100) {
    finishText()
    return
  }
  typing = true
  main.querySelector('.advance')?.classList.add('invisible')
  let n = 0
  typeTimer = window.setInterval(
    () => {
      main.querySelector('.line span')!.textContent = text.slice(0, ++n)
      if (n === text.length) finishText()
    },
    Math.max(10, (100 - settings.speed) * 0.86),
  )
}
function ending() {
  return `<section class="ending"><small>第一幕　 /　完</small><h2>${g().answers.end === '0' ? '永不取消的预约' : '坐到世界的终点'}</h2>
  ${rule}<p>我的推论 · ${verdicts[g().answers.verdict].title}</p><p>契约还剩 ${days(g())} 天。<br>我们的下一站，是消失了十年的北口。</p>
  <p>与玛格丽特留下了 ${memories(g()).length} 段日常回忆</p>
  ${btn('retry', '重新推理', RotateCcw)}${btn('log', '章节记录', BookOpen)}${btn('slots', '存档', Save)}${btn('title', '回到标题', House)}</section>`
}
function render() {
  clearInterval(typeTimer)
  typing = false
  const bg = art()
  if (scene.dataset.art !== bg) {
    scene.dataset.art = bg
    const url = window.gameArt?.[bg] ?? './art/' + bg + '.webp'
    scene.style.backgroundImage = 'url("' + url + '")'
    scene.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 480 })
  }
  const mode = !game
    ? 'home'
    : game.active
      ? 'dialogue'
      : complete(game, 'end')
        ? 'final'
        : game.place
          ? 'place'
          : 'map'
  document.body.className = mode + (settings.mute ? ' muted' : '')
  main.innerHTML = !game ? title() : game.active ? story() : complete(game, 'end') ? ending() : explore()
  if (game?.active) typeText()
}
function step(choice?: number, confirm = false) {
  const id = g().active!
  advance(g(), choice, confirm)
  if (!g().active) {
    tone(659)
    tone(988, 1.8, 0.09, 0.18)
    if (id !== 'end')
      toast(
        events[id].memory ? '共享记忆 · ' + events[id].memory : '线索已记录 · ' + clues[events[id].clue!][1],
      )
  }
  save()
  render()
}

function panel(title: string, html: string) {
  dialog.classList.remove('hall')
  dialog.innerHTML = `<div class="panel-head"><h2>${title}</h2>${round('close', '关闭', X)}</div><article>${html}</article>`
  if (!dialog.open) dialog.showModal()
  dialog.scrollTop = 0
}
function menu() {
  panel(
    '游戏菜单',
    `<p>${chapters[chapter(g())]}${g().active === 'intro' ? '' : ' · ' + days(g()) + ' 天'}</p><div class="menu">
  ${btn('slots', '存档与读档', Save)}${btn('settings', '游戏设置', Settings)}
  ${btn('log', '章节记录', BookOpen)}${btn('board', '线索板', Network)}
  ${g().active === 'intro' ? '' : btn('cat', '玛格丽特', Cat)}${btn('title', '回到标题', House)}</div>`,
  )
}
function settingsPanel() {
  panel(
    '游戏设置',
    `<p>声音和阅读偏好会保存在这台设备上。</p>
    ${(['speed', 'volume'] as const)
      .map(
        (key, i) => `<label>${i ? '音量' : '文字速度'}<b>${settings[key]}</b>
    <input type="range" min="0" max="100" name="${key}" value="${settings[key]}"></label>`,
      )
      .join('')}
    <small>文字速度调至 100 时整句显示。轻触对话可立即显示全文。</small>
    <div class="menu">${btn('mute', settings.mute ? '开启声音' : '静音', settings.mute ? VolumeX : Volume2)}${fullButton()}</div>
    <p>空格或回车推进对话，Esc 关闭面板或返回。<br>自由走访不消耗天数，只有确认休息才进入下一夜。</p>`,
  )
}
function slots() {
  panel(
    game ? '存档与读档' : '读取存档',
    ['auto', '1', '2', '3']
      .map((key) => {
        const entry = read(key),
          file = slot(key)
        const place = file?.active ? events[file.active].title : file?.place ? places[file.place] : '街区地图'
        return `<div class="slot"><div>${key === 'auto' ? '自动存档' : '存档 0' + key}<small>${file ? chapters[chapter(file)] + ' · ' + (complete(file, 'end') ? '完' : place) + '<br>' + new Date(Number(entry.time)).toLocaleString('zh-CN') : entry ? '存档不兼容或已损坏' : '暂无记录'}</small></div>
      ${game && key !== 'auto' ? btn('save:' + key, '保存') : ''}${btn('load:' + key, '读取', undefined, '', !file)}</div>`
      })
      .join('') + '<p>仅保存在当前浏览器。读取手动存档会替换自动进度。</p>',
  )
}
function catPanel() {
  const id = g().done.findLast((k) => events[k].clue)
  const human = art() === 'witch'
  panel(
    '玛格丽特小姐',
    `<div class="profile"><i class="portrait ${human ? 'human' : ''}"></i>
  <div>${human ? '魔女 · 化身中' : '黑猫'}　/　${bond(g())}<small>生命羁绊 · ${days(g())} 天</small></div></div>
  <blockquote>「${id ? clues[events[id].clue!][3] : '先听我说完。我们还得一起回去呢。'}」</blockquote>
  <p>${goal(g())}</p><h3>共享记忆</h3>${
    memories(g())
      .map((k) => btn('history:' + k, events[k].memory!, Feather))
      .join('') || '<small>一起经历街区里蓝色标记的日常，留下共同回忆。</small>'
  }`,
  )
}
function links() {
  const groups = [
    [['ticket', 'receipt', 'call'], 'order', '事故时间线'],
    [['score', 'tape'], 'tape', '旧线的声音'],
    [['mine', 'hers'], 'split', '两份证词'],
  ] as const
  return groups
    .map(([ids, key, title]) => {
      if (!ids.some((id) => complete(g(), id))) return ''
      const nodes = ids.map((id) => (complete(g(), id) ? clues[events[id].clue!][1] : '？'))
      return `<div class="chain ${complete(g(), key) ? 'joined' : ''}"><b>${title}</b>
      ${nodes.map((n) => `<span>${n}</span>`).join('')}${complete(g(), key) ? icon(Check) : ''}</div>`
    })
    .join('')
}
function board() {
  const task = research()
  panel(
    '线索板',
    `<p>${goal(g())}</p>
  ${task === 'hall' ? btn('hall', '进入逻辑殿堂', Network, 'cta', !!g().active) : task ? btn('event:' + task, task === 'order' ? '重组时间线' : '比对两份证词', Network, 'cta', !!g().active) : ''}
  ${links()}<div class="legend">事实　 /　推测　 /　矛盾　 /　未知</div>
  <div class="cards">${collected(g().done)
    .reverse()
    .map((key) => {
      const [type, title, text, comment] = clues[key]
      return `<details data-kind="${type}"><summary><small>${type}</small>${title}</summary><p>${text}</p>
      <blockquote>玛格丽特　「${comment}」</blockquote></details>`
    })
    .join('')}</div><small>点开卡片查看详情和玛格丽特的批注。</small>`,
  )
}
// Evidence comes only from this playthrough. Only confirmed inferences survive closing the room.
let picked: string[] = []
let combining = false
function hall(feedback = '') {
  const game = g()
  if (!complete(game, 'umbrella') || game.active || complete(game, 'end')) return
  const evidence = collected(game.done)
  const count = game.deductions.length
  const pair = combining ? pairOf(paths, picked) : undefined
  const conclusion = pair && verdicts[pair]
  const next = Object.keys(inferences).find((k) => !game.deductions.includes(k))
  const cards = combining ? game.deductions : evidence
  const label = (k: string) => (combining ? inferences[k].title : clues[k as Clue][1])
  panel(
    '逻辑殿堂',
    `
    <div class="theory-tabs">
      ${btn('hall', '本周目线索 · ' + evidence.length, Search, combining ? '' : 'chosen')}
      ${btn('deductions', '小推论 · ' + count + ' / 3', Network, combining ? 'chosen' : '', !count)}
    </div>
    <div class="workbench">
      <small>${combining ? '选两条小推论，看看它们指向哪一种身份。' : '选两张线索推理，凑齐两条小推论即可组合。'}</small>
      <div class="pair">${[0, 1].map((i) => `<span>${picked[i] ? label(picked[i]) : '◇'}</span>`).join(icon(Network))}</div>
      ${feedback ? `<div role="status">${feedback}</div>` : ''}
      ${
        conclusion
          ? `<h3>${conclusion.title}</h3><p>${conclusion.text}</p>${btn('present', '把猜想告诉她', Moon, 'cta')}`
          : combining
            ? count < 2
              ? btn('hall', '继续寻找关联', Search)
              : ''
            : btn('infer', '推理', Sparkles, 'cta', picked.length !== 2) +
              (count >= 2 ? btn('deductions', '组合推论', Network) : '') +
              (next ? btn('help', '提示', Cat) : '')
      }
    </div>
    <div class="evidence">${cards
      .map((k) => {
        const selected = picked.includes(k)
        const [kind, , text] = combining ? ['推测', '', inferences[k].reasoning] : clues[k as Clue]
        const source = combining ? inferences[k].evidence.map((c) => clues[c][1]).join(' ＋ ') : kind
        return `<button data-action="pick:${k}" data-kind="${kind}" aria-pressed="${selected}">
        <small>${source}</small><strong>${label(k)}</strong><span>${text}</span>
      </button>`
      })
      .join('')}</div>`,
  )
  dialog.classList.add('hall')
}

function log() {
  const id = g().active
  panel(
    '章节记录',
    `<p>${goal(g())}</p>
    ${
      g().answers.verdict
        ? `<h3>本幕推论 · ${verdicts[g().answers.verdict].title}</h3>
      <small>${paths[g().answers.verdict].map((k) => inferences[k].title).join(' ＋ ')}</small>
      <p>${verdicts[g().answers.verdict].text}</p>`
        : ''
    }
    ${id ? btn('history:' + id, '当前对话 · ' + events[id].title, History, 'cta') : ''}
    ${chapters
      .map((c, i) => {
        if (i > chapter(g())) return ''
        const index = g().done.indexOf(['intro', 'order', 'split', 'end'][i])
        const start = i ? g().done.indexOf(['intro', 'order', 'split', 'end'][i - 1]) + 1 : 0
        return `<h3>${c}</h3>${g()
          .done.slice(start, index === -1 ? undefined : index + 1)
          .map((k) =>
            btn(
              'history:' + k,
              `<span>${events[k].title}<small>${events[k].summary}</small></span>`,
              events[k].memory ? Feather : BookOpen,
              'record',
            ),
          )
          .join('')}`
      })
      .reverse()
      .join('')}`,
  )
}
function historyPanel(id: string) {
  const active = g().active === id
  const keys = g().done.slice(0, active ? undefined : g().done.indexOf(id) + 1)
  if (active) keys.push(id)
  const answers = Object.fromEntries(keys.filter((k) => g().answers[k]).map((k) => [k, g().answers[k]]))
  if (id === 'end') answers.verdict = g().answers.verdict
  const transcript = beats(id, answers)
  if (answers[id] && events[id].options) {
    const before = beats(id, { ...answers, [id]: '' }).length
    transcript.splice(before, 0, {
      speaker: '选择',
      text: events[id].options![Number(answers[id])],
      flash: false,
      art: 'map',
    })
  }
  panel(
    events[id].title,
    btn('log', '章节记录', ChevronLeft) +
      transcript
        .slice(0, active ? g().line + 1 + Number(!!answers[id]) : undefined)
        .map((l) => `<p>${l.speaker ? `<em>${l.speaker}</em>　` : ''}${l.text}</p>`)
        .join(''),
  )
}
let puzzle: Puzzle,
  input: number[] = []
function challenge() {
  const { prompt, keys, solution, hint } = puzzles[puzzle]
  if (puzzle === 'ticket') {
    input = [0]
    panel(
      events.ticket.title,
      `<p>${prompt}</p>
      <div class="ticket"><b>月見坂　→　南口</b><hr>片道乗車券　　￥ 180
      <strong>出場　18:14</strong><small>No. 012840 · TSUKIMIZAKA</small></div>
      <label>光照角度 <input name="tilt" type="range" min="0" max="65" value="0"></label>
      ${btn('solve', '辨认出站时间', Search, 'cta', true)}
      <details><summary>玛格丽特的提示</summary><p>${hint}</p></details>`,
    )
    return
  }
  const full = input.length === solution.length
  const ok = solved(puzzle, input)
  panel(
    events[puzzle].title,
    `<p>${prompt}</p><div class="sequence">${solution.map((_, i) => `<span>${keys[input[i]] ?? '◇'}</span>`).join('')}</div>
    <div class="keys">${keys.map((key, i) => btn('key:' + i, key, undefined, '', full)).join('')}</div>
    <p>${ok ? '顺利吻合。' : full ? '对不上……清空后再试一次。' : puzzle === 'tape' ? '旧谱 · 燕子从中间飞向高处，最后低低掠过水面。' : '依次点选上面的证物。'}</p>
    ${ok ? btn('solve', '继续调查', Sparkles, 'cta') : btn('reset', '清空', RotateCcw)}
    ${!ok ? `<details><summary>玛格丽特的提示</summary><p>${hint}</p></details>` : ''}`,
  )
}
function ask(text: string, action: string) {
  panel('确认操作', `<p>${text}</p>${btn('close', '取消')}${btn(action, '确定', Check, 'cta')}`)
}
function back() {
  if (dialog.open) {
    dialog.close()
    return
  }
  if (!game) return
  if (game.active && game.active !== 'intro')
    return ask('离开将放弃本次尚未完成的对话，之后可重新调查。', 'cancel')
  if (game.place && !game.active && !complete(game, 'end')) {
    visit(game)
    save()
    render()
  } else menu()
}
function dispatch(action: string) {
  notice.textContent = ''
  const [name, arg] = action.split(':')
  startMusic(level())
  if (!['next', 'prev', 'key', 'mute', 'skip'].includes(name)) tone(782, 0.19, 0.045)
  switch (name) {
    case 'new':
      if (slot('auto')) return ask('新游戏会覆盖自动进度，手动存档和已读记录会保留。', 'start')
    case 'start':
      game = fresh()
      break
    case 'continue':
      game = slot('auto')
      break
    case 'load':
      if (game) return ask('读取后将替换当前进度。', 'read:' + arg)
    case 'read':
      game = slot(arg)
      break
    case 'save':
      if (read(arg)) return ask('覆盖这个手动存档？', 'write:' + arg)
    case 'write':
      save(arg)
      return slots()
    case 'title':
      game = undefined
      break
    case 'close':
      return dialog.close()
    case 'back':
      return back()
    case 'cancel':
      cancel(g())
      break
    case 'visit':
      visit(g(), arg as Place)
      break
    case 'map':
      visit(g())
      break
    case 'settings':
      return settingsPanel()
    case 'menu':
      return menu()
    case 'slots':
      return slots()
    case 'cat':
      return catPanel()
    case 'log':
      return log()
    case 'history':
      return historyPanel(arg)
    case 'board':
      return board()
    case 'event':
      if (arg in puzzles) {
        puzzle = arg as Puzzle
        input = []
        return challenge()
      }
      begin(g(), arg)
      break
    case 'hall':
    case 'deductions':
      combining = name === 'deductions'
      picked = []
      return hall()
    case 'pick': {
      const top = dialog.scrollTop
      if (picked.includes(arg)) picked = picked.filter((k) => k !== arg)
      else picked = [...picked.slice(-1), arg]
      hall()
      if (picked.length < 2) dialog.scrollTop = top
      return
    }
    case 'help': {
      const next = Object.keys(inferences).find((k) => !g().deductions.includes(k))
      return hall(next ? '玛格丽特　「' + inferences[next].hint + '」' : '三条推论都记下来了。')
    }
    case 'infer': {
      const id = infer(g(), picked)
      if (!id) {
        const lead = Object.values(inferences).find((rule) =>
          rule.evidence.some((key) => picked.includes(key)),
        )
        return hall(
          lead ? '玛格丽特　「' + lead.hint + '」' : '这些能帮我们重走当晚的路。关于她的身世，换两张试试。',
        )
      }
      save()
      picked = []
      tone(659)
      return hall(`<h3>${inferences[id].title}</h3><p>${inferences[id].reasoning}</p>`)
    }
    case 'retry':
      return ask('保留调查和日常记录，回到第三夜重新推理。当前尾声的自动存档将更新。', 'reconsider')
    case 'reconsider':
      reconsider(g())
      save()
      render()
      picked = []
      combining = true
      return hall()
    case 'present':
      return ask('将按你的推论进入第一幕尾声。还想尝试其他推论，可以先手动存档。', 'finish')
    case 'finish':
      if (!conclude(g(), picked)) return hall()

      break
    case 'reset':
      input = []
      return challenge()
    case 'key':
      input.push(Number(arg))
      tone([392, 494, 659][Number(arg)])
      return challenge()
    case 'solve':
      begin(g(), puzzle, input)
      break
    case 'choose':
      return step(Number(arg))
    case 'night':
      return step(undefined, true)
    case 'next':
      if (typing) return finishText()
      if (main.querySelector('.choices button') || main.querySelector('[data-action=night]')) return
      return step()
    case 'prev':
      if (g().line) {
        g().line--
        const id = g().active!
        if (events[id].options && g().line < beats(id, { ...g().answers, [id]: '' }).length)
          delete g().answers[id]
      }
      break
    case 'skip': {
      const id = g().active!
      const last = beats(id, g().answers).length - 1
      while (g().line < last && seen.has(lineKey(g().line))) g().line++
      break
    }
    case 'mute':
      settings.mute = !settings.mute
      write('mute', settings.mute)
      volume(level())
      if (dialog.open) settingsPanel()
      if (!game) render()
      return
    case 'fullscreen':
      if (document.fullscreenElement) void document.exitFullscreen()
      else void document.documentElement.requestFullscreen().catch(() => toast('当前浏览器无法全屏'))
      return
  }
  dialog.close()
  save()
  render()
}
document.addEventListener('click', (e) => {
  const target = e.target as HTMLElement
  const action = target.closest('button')?.dataset.action
  if (action) dispatch(action)
  else if (target === dialog) dialog.close()
})
document.addEventListener('keydown', (e) => {
  if (dialog.open || e.repeat) return
  if (e.key === 'Escape') back()
  if (game?.active && (e.key === 'Enter' || e.key === ' ') && !(e.target instanceof HTMLButtonElement)) {
    e.preventDefault()
    dispatch('next')
  }
})
dialog.addEventListener('input', (e) => {
  const control = e.target as HTMLInputElement
  if (control.name === 'tilt') {
    const tilt = control.valueAsNumber
    input = [tilt]
    const visible = solved('ticket', input)
    const ticket = dialog.querySelector<HTMLElement>('.ticket')!
    ticket.style.setProperty('--tilt', tilt + 'deg')
    ticket.style.setProperty('--shine', tilt * 1.6 + '%')
    ticket.classList.toggle('lit', visible)
    const next = dialog.querySelector<HTMLButtonElement>('[data-action=solve]')!
    if (next.disabled && visible) tone(659)
    next.disabled = !visible
    return
  }
  const key = control.name as 'speed' | 'volume'
  settings[key] = control.valueAsNumber
  write(key, settings[key])
  control.previousElementSibling!.textContent = control.value
  volume(level())
  if (key === 'speed' && settings.speed === 100 && typing) finishText()
})
document.addEventListener('fullscreenchange', () => {
  if (!game) render()
  if (dialog.open) settingsPanel()
})
document.querySelector('#air')!.innerHTML = Array.from(
  { length: 44 },
  () =>
    `<i style="left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:-${Math.random() * 12}s;animation-duration:${6 + Math.random() * 8}s"></i>`,
).join('')
render()
