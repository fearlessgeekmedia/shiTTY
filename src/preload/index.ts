import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('electron', {
  send: (channel: string, data: any) => {
    console.log(`[Preload] Sending to ${channel}:`, data)
    ipcRenderer.send(channel, data)
  },
  on: (channel: string, callback: (data: any) => void) => {
    console.log(`[Preload] Listening on ${channel}`)
    ipcRenderer.on(channel, (_, data) => {
      console.log(`[Preload] Received on ${channel}`)
      callback(data)
    })
  },
})
