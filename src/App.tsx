import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { Background, type Mode } from './components'
import { Dock, SoundButton } from './gecko'
import { Prologue } from './prologue'
import { Cake, Frost, Leaves, Letter, Penalty, type SceneProps } from './scenes'
import { audio } from './audio'

const scenes = [Leaves, Frost, Penalty, Cake, Letter]
const battery = [22, 48, 70, 92, 100]

export default function App() {
  const [phase, setPhase] = useState<'intro' | 'story'>('intro')
  const [run, setRun] = useState(0)
  const [step, setStep] = useState(0)
  const [mode, setMode] = useState<Mode>('autumn')
  const [line, setLine] = useState('')
  const [pro, setPro] = useState(3)
  const [sound, setSound] = useState(true)

  useEffect(() => { audio.setEnabled(sound) }, [sound])

  const say = useCallback((s: string) => setLine(s), [])
  const next = useCallback(() => setStep(s => Math.min(s + 1, scenes.length - 1)), [])
  const startStory = useCallback(() => setPhase('story'), [])
  const restart = useCallback(() => {
    setStep(0); setMode('autumn'); setLine(''); setPro(3)
    setRun(r => r + 1); setPhase('intro')
  }, [])

  const props: SceneProps = { next, restart, say, setMode }
  const Scene = scenes[step]
  const b = phase === 'intro' ? pro : battery[step]

  return (
    <>
      <Background mode={mode} />
      <div className="app">
        <header className="top">
          <div className="battery">
            <span>🔋 باتری اجتماعی</span>
            <div className="bar"><i style={{ width: `${b}%` }} /></div>
            <b dir="ltr">{b}%</b>
          </div>
          <SoundButton on={sound} toggle={() => setSound(v => !v)} />
        </header>

        {phase === 'intro' ? (
          <Prologue key={run} onDone={startStory} setBattery={setPro} />
        ) : (
          <>
            <main className="stage">
              <AnimatePresence mode="wait">
                <Scene key={step} {...props} />
              </AnimatePresence>
            </main>
            <Dock say={line} />
          </>
        )}
      </div>
    </>
  )
}