'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { BOOT_MESSAGES, getBanner, processCommand } from './commands'

type EntryKind = 'boot' | 'input' | 'output'

interface TerminalEntry {
  id: number
  kind: EntryKind
  text?: string
  node?: React.ReactNode
}

let _id = 0
function uid() { return _id++ }

export default function Terminal() {
  const [entries, setEntries] = useState<TerminalEntry[]>([])
  const [input, setInput] = useState('')
  const [cmdHistory, setCmdHistory] = useState<string[]>([])
  const [historyIdx, setHistoryIdx] = useState(-1)
  const [isBooted, setIsBooted] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let cancelled = false

    async function boot() {
      for (const msg of BOOT_MESSAGES) {
        if (cancelled) return
        await sleep(msg.delay)
        if (cancelled) return
        setEntries(prev => [...prev, { id: uid(), kind: 'boot', text: msg.text }])
      }
      if (cancelled) return
      await sleep(300)
      setEntries(prev => [...prev, { id: uid(), kind: 'output', node: getBanner() }])
      setIsBooted(true)
      setTimeout(() => inputRef.current?.focus(), 50)
    }

    boot()
    return () => { cancelled = true }
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [entries])

  const runCommand = useCallback((raw: string) => {
    const trimmed = raw.trim()
    if (!trimmed) {
      setEntries(prev => [...prev, { id: uid(), kind: 'input', text: '' }])
      return
    }

    setCmdHistory(prev => [trimmed, ...prev.slice(0, 99)])
    setHistoryIdx(-1)

    if (trimmed === 'clear') {
      setEntries([])
      return
    }

    const output = processCommand(trimmed)
    setEntries(prev => [
      ...prev,
      { id: uid(), kind: 'input', text: trimmed },
      { id: uid(), kind: 'output', node: output },
    ])
  }, [])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      runCommand(input)
      setInput('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const next = Math.min(historyIdx + 1, cmdHistory.length - 1)
      setHistoryIdx(next)
      if (next >= 0) setInput(cmdHistory[next])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const next = Math.max(historyIdx - 1, -1)
      setHistoryIdx(next)
      setInput(next === -1 ? '' : cmdHistory[next])
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const cmds = ['help', 'whoami', 'about', 'skills', 'experience', 'projects', 'education', 'contact', 'ls', 'clear', 'banner', 'man arta', 'sudo hire-me', 'ping arta', 'neofetch']
      const match = cmds.find(c => c.startsWith(input.toLowerCase()))
      if (match) setInput(match)
    } else if (e.ctrlKey && e.key === 'c') {
      setEntries(prev => [...prev, { id: uid(), kind: 'input', text: input + '^C' }])
      setInput('')
    } else if (e.ctrlKey && e.key === 'l') {
      e.preventDefault()
      setEntries([])
    }
  }

  return (
    <div
      className="flex flex-col h-screen bg-[#080808] select-none"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Title bar */}
      <div className="flex items-center gap-3 px-4 py-2.5 bg-[#111] border-b border-[#1f1f1f] shrink-0 select-none">
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500 opacity-90" />
          <span className="w-3 h-3 rounded-full bg-yellow-500 opacity-90" />
          <span className="w-3 h-3 rounded-full bg-green-500 opacity-90" />
        </div>
        <span className="mx-auto text-[11px] text-gray-600 tracking-wider">arta@portfolio:~</span>
        <span className="text-[10px] text-gray-700 ml-auto hidden sm:block">ARTA-OS v5.0.0</span>
      </div>

      {/* Terminal body */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 font-mono text-[13px] sm:text-sm leading-relaxed">
        {entries.map(entry => (
          <div key={entry.id} className="animate-fadeIn">
            {entry.kind === 'boot' && (
              <div className="text-green-800 text-xs py-px whitespace-pre">{entry.text ?? ''}</div>
            )}
            {entry.kind === 'input' && (
              <div className="flex gap-0.5 mt-2 mb-0.5">
                <span className="text-green-500 shrink-0 select-none">arta@portfolio:~$</span>
                <span className="text-gray-100 ml-2 break-all select-text">{entry.text}</span>
              </div>
            )}
            {entry.kind === 'output' && entry.node !== null && (
              <div className="mt-1 mb-3 pl-1">{entry.node}</div>
            )}
          </div>
        ))}

        {/* Input prompt */}
        {isBooted && (
          <div className="flex items-center mt-2 pb-4">
            <span className="text-green-500 shrink-0 select-none">arta@portfolio:~$</span>
            <div className="relative ml-2 flex-1 flex items-center">
              <span className="text-gray-100 whitespace-pre">{input}</span>
              <span className="w-[0.55em] h-[1.1em] bg-green-400 inline-block ml-px animate-blink align-middle opacity-90" />
              <input
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="absolute inset-0 opacity-0 w-full cursor-default"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                tabIndex={0}
              />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Status bar */}
      <div className="shrink-0 flex items-center gap-4 px-4 py-1 bg-[#111] border-t border-[#1f1f1f] text-[10px] text-gray-700 select-none">
        <span className="text-green-800">●</span>
        <span>Python · FastAPI · PostgreSQL · Redis · Docker</span>
        <span className="ml-auto hidden sm:block">Tab: autocomplete  ·  ↑↓: history  ·  Ctrl+L: clear</span>
      </div>
    </div>
  )
}

function sleep(ms: number) {
  return new Promise<void>(r => setTimeout(r, ms))
}
