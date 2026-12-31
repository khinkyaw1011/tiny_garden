/** Soft sounds made with Web Audio, so there are no audio files to download. */

type SoundName =
  | 'select'
  | 'planted'
  | 'watered'
  | 'grew'
  | 'bloomed'
  | 'harvested'
  | 'discovered'
  | 'refused'
  | 'sail'
  | 'celebrate'

/** [frequency in Hz, start in seconds, length in seconds] */
type Note = [number, number, number]

const TUNES: Record<Exclude<SoundName, 'watered'>, Note[]> = {
  select: [[520, 0, 0.09]],
  planted: [[294, 0, 0.12], [392, 0.07, 0.16]],
  grew: [[440, 0, 0.12], [587, 0.08, 0.2]],
  bloomed: [[523, 0, 0.16], [659, 0.1, 0.16], [784, 0.2, 0.32]],
  harvested: [[659, 0, 0.1], [880, 0.08, 0.24]],
  discovered: [[587, 0, 0.18], [740, 0.13, 0.18], [880, 0.26, 0.2], [1175, 0.39, 0.42]],
  refused: [[233, 0, 0.14], [196, 0.1, 0.2]],
  sail: [[392, 0, 0.22], [494, 0.16, 0.22], [587, 0.32, 0.24], [784, 0.48, 0.45]],
  celebrate: [
    [523, 0, 0.2], [659, 0.15, 0.2], [784, 0.3, 0.2], [1047, 0.45, 0.5],
    [784, 0.7, 0.2], [1047, 0.85, 0.7],
  ],
}

let audio: { context: AudioContext; output: GainNode } | null = null
let muted = false

/** Browsers only allow sound after a tap or key press, so this runs on the first one. */
export function unlockSound(): void {
  if (!audio) {
    if (typeof AudioContext === 'undefined') return
    const context = new AudioContext()
    const soften = context.createBiquadFilter()
    soften.type = 'lowpass'
    soften.frequency.value = 2200
    const output = context.createGain()
    output.gain.value = muted ? 0 : 1
    output.connect(soften).connect(context.destination)
    audio = { context, output }
  }
  if (audio.context.state !== 'running') void audio.context.resume().catch(() => {})
}

export function setMuted(value: boolean): void {
  muted = value
  if (audio) audio.output.gain.setTargetAtTime(value ? 0 : 1, audio.context.currentTime, 0.02)
}

export function playSound(name: SoundName): void {
  if (!audio || muted || audio.context.state !== 'running') return
  const { context, output } = audio
  const start = context.currentTime + 0.01

  if (name === 'watered') {
    // Three falling drops.
    for (const [i, pitch] of [900, 720, 1020].entries()) {
      drop(context, output, pitch, start + i * 0.09)
    }
    return
  }
  for (const [pitch, delay, length] of TUNES[name]) {
    const { gain, oscillator } = voice(context, output, pitch)
    const at = start + delay
    gain.gain.setValueAtTime(0, at)
    gain.gain.linearRampToValueAtTime(0.09, at + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length + 0.12)
    oscillator.start(at)
    oscillator.stop(at + length + 0.15)
  }
}

function voice(context: AudioContext, output: GainNode, pitch: number) {
  const oscillator = context.createOscillator()
  oscillator.type = 'triangle'
  oscillator.frequency.value = pitch
  const gain = context.createGain()
  oscillator.connect(gain).connect(output)
  return { oscillator, gain }
}

function drop(context: AudioContext, output: GainNode, pitch: number, at: number) {
  const { gain, oscillator } = voice(context, output, pitch)
  oscillator.type = 'sine'
  oscillator.frequency.setValueAtTime(pitch, at)
  oscillator.frequency.exponentialRampToValueAtTime(pitch * 0.55, at + 0.09)
  gain.gain.setValueAtTime(0, at)
  gain.gain.linearRampToValueAtTime(0.07, at + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.14)
  oscillator.start(at)
  oscillator.stop(at + 0.16)
}
