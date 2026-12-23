class SoundEngine {
  private ctx: AudioContext | null = null
  public enabled = true

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }
    return this.ctx
  }

  private playTone(freq: number, duration: number, volume = 0.05, delay = 0, type: OscillatorType = 'sine') {
    const ctx = this.ensureContext()
    if (!ctx) return
    const now = ctx.currentTime + delay
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = type
    osc.frequency.setValueAtTime(freq, now)

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.025)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now)
    osc.stop(now + duration + 0.04)
  }

  playShuffle() {
    const notes = [329.63, 392.0, 493.88, 587.33, 440.0]
    notes.forEach((n, idx) => {
      this.playTone(n, 0.22, 0.032, idx * 0.065, 'triangle')
    })
  }

  playPick() {
    this.playTone(523.25, 0.28, 0.045, 0, 'sine')
    this.playTone(783.99, 0.45, 0.038, 0.07, 'sine')
  }

  playReveal() {
    const chord = [392.0, 493.88, 587.33, 783.99]
    chord.forEach((freq, i) => {
      this.playTone(freq, 0.75, 0.035, i * 0.08, 'sine')
    })
  }

  playSoftTap() {
    this.playTone(440, 0.12, 0.02, 0, 'sine')
  }
}

export const soundEngine = new SoundEngine()
