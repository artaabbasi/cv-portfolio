'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { processCommand, getBanner } from './commands'

type Entry = { id: number; kind: 'input' | 'output'; text?: string; node?: React.ReactNode }
let _id = 0
const uid = () => _id++

export default function MiniTerminal() {
  const [entries, setEntries] = useState<Entry[]>([])
  const [input, setInput] = useState('')
  const [cmdHistory, setCmdHistory] = useState<string[]>([])
  const [historyIdx, setHistoryIdx] = useState(-1)
  const [ready, setReady] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setEntries([
      { id: uid(), kind: 'output', node: (
        <div className="terminal-font text-[11px] space-y-0.5 text-green-400 mb-1">
          <div className="text-green-300 font-bold">Welcome to Arta&apos;s terminal</div>
          <div className="text-gray-500">Type <span className="text-green-400">contact</span> · <span className="text-green-400">projects</span> · <span className="text-green-400">help</span></div>
        </div>
      )},
    ])
    setReady(true)
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [entries])

  const run = useCallback((raw: string) => {
    const cmd = raw.trim()
    if (!cmd) return
    setCmdHistory(p => [cmd, ...p.slice(0, 49)])
    setHistoryIdx(-1)
    if (cmd === 'clear') { setEntries([]); return }
    const out = processCommand(cmd)
    setEntries(p => [
      ...p,
      { id: uid(), kind: 'input', text: cmd },
      { id: uid(), kind: 'output', node: out },
    ])
  }, [])

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') { run(input); setInput('') }
    else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const i = Math.min(historyIdx + 1, cmdHistory.length - 1)
      setHistoryIdx(i); if (i >= 0) setInput(cmdHistory[i])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const i = Math.max(historyIdx - 1, -1)
      setHistoryIdx(i); setInput(i === -1 ? '' : cmdHistory[i])
    } else if (e.ctrlKey && e.key === 'l') {
      e.preventDefault(); setEntries([])
    }
  }

  return (
    <div
      className="terminal-font rounded-xl overflow-hidden border border-green-900/40 bg-[#050505] flex flex-col"
      style={{ height: 320 }}
      onClick={() => inputRef.current?.focus()}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 px-3 py-2 bg-[#0f0f0f] border-b border-[#1a1a1a] shrink-0">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
        </div>
        <span className="mx-auto text-[10px] text-gray-600 tracking-wider">arta@portfolio:~</span>
      </div>

      {/* Output */}
      <div className="flex-1 overflow-y-auto terminal-scroll p-3 text-[11px] text-green-400 leading-relaxed">
        {entries.map(e => (
          <div key={e.id}>
            {e.kind === 'input' && (
              <div className="flex gap-1.5 mt-1.5">
                <span className="text-green-600 shrink-0">$</span>
                <span className="text-gray-200">{e.text}</span>
              </div>
            )}
            {e.kind === 'output' && e.node !== null && (
              <div className="mt-0.5 mb-1">{e.node}</div>
            )}
          </div>
        ))}

        {ready && (
          <div className="flex items-center mt-1.5">
            <span className="text-green-600 shrink-0 mr-1.5">$</span>
            <span className="text-gray-200 whitespace-pre">{input}</span>
            <span className="w-[0.5em] h-[0.9em] bg-green-400 inline-block ml-px cursor-blink" />
            <input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={onKey}
              className="absolute opacity-0 w-px h-px"
              autoComplete="off"
              spellCheck={false}
              autoCapitalize="off"
            />
          </div>
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  )
}
