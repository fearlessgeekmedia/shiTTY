import { useEffect, useRef } from 'react'
import { Terminal } from '@xterm/xterm'
import { FitAddon } from '@xterm/addon-fit'
import '@xterm/xterm/css/xterm.css'

declare global {
  interface Window {
    electron: {
      send: (channel: string, data: any) => void
      on: (channel: string, callback: (data: any) => void) => void
    }
  }
}

function App() {
  const terminalRef = useRef<HTMLDivElement>(null)
  const xtermRef = useRef<Terminal | null>(null)

  useEffect(() => {
    if (!terminalRef.current) return

    const term = new Terminal({
      cursorBlink: true,
      fontSize: 14,
      fontFamily: 'monospace',
      theme: {
        background: '#000000',
        foreground: '#ffffff',
      },
    })

    const fitAddon = new FitAddon()
    term.loadAddon(fitAddon)
    term.open(terminalRef.current)
    fitAddon.fit()

    xtermRef.current = term

    // Handle input
    term.onData((data) => {
      window.electron.send('terminal-input', data)
    })

    // Handle incoming data
    window.electron.on('terminal-data', (data) => {
      console.log('Received data from PTY:', data)
      term.write(data)
    })

    // Handle resize
    const handleResize = () => {
      fitAddon.fit()
      window.electron.send('terminal-resize', {
        cols: term.cols,
        rows: term.rows,
      })
    }

    window.addEventListener('resize', handleResize)
    
    // Initial resize sync
    handleResize()

    return () => {
      window.removeEventListener('resize', handleResize)
      term.dispose()
    }
  }, [])

  return (
    <div className="app-container">
      <div className="title-bar">
        shiTTY TERMINAL v0.0.1
      </div>
      <div className="terminal-wrapper" ref={terminalRef} />
    </div>
  )
}

export default App
