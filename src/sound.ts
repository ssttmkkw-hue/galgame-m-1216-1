// A small nocturne and filtered rain, synthesized locally after a user gesture.
let ctx: AudioContext, master: GainNode
export function volume(level: number) {
  if (master) master.gain.setTargetAtTime(level, ctx.currentTime, 0.08)
}
export function tone(freq: number, duration = 1.4, amp = 0.1, delay = 0) {
  if (!ctx || ctx.state !== 'running') return
  const at = ctx.currentTime + delay
  const osc = ctx.createOscillator()
  const envelope = ctx.createGain()
  osc.frequency.value = freq
  envelope.gain.setValueAtTime(0, at)
  envelope.gain.linearRampToValueAtTime(amp, at + 0.018)
  envelope.gain.exponentialRampToValueAtTime(0.0001, at + duration)
  osc.connect(envelope).connect(master)
  osc.start(at)
  osc.stop(at + duration)
}
export function startMusic(level: number) {
  if (!window.AudioContext) return
  if (ctx) {
    if (ctx.state === 'suspended') void ctx.resume()
    return
  }
  ctx = new AudioContext()
  master = ctx.createGain()
  master.gain.value = level
  master.connect(ctx.destination)
  const rain = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate)
  const samples = rain.getChannelData(0)
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 0.065 - 0.0325
  const source = ctx.createBufferSource()
  source.loop = true
  source.buffer = rain
  const filter = ctx.createBiquadFilter()
  filter.frequency.value = 1150
  source.connect(filter).connect(master)
  source.start()
  const progression = [
    [50, 57, 61, 66, 69],
    [47, 54, 57, 62, 66],
    [43, 50, 57, 59, 62],
    [45, 52, 55, 59, 61],
  ]
  let bar = 0
  function play() {
    const chord = progression[bar % 4]
    const hz = (n: number) => 440 * 2 ** ((n - 69) / 12)
    chord.forEach((n, i) => tone(hz(n), 4.6, 0.068, i * 0.13))
    const top = [4, 3, 2, 3, 4, 2, 3, 1][bar % 8]
    tone(hz(chord[top] + 12), 2.6, 0.045, 1.52)
    if (bar % 2 === 0) tone(hz(chord[3] + 12), 2, 0.04, 2.34)
    bar++
  }
  play()
  setInterval(play, 3850)
}
