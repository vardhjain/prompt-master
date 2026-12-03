export type Note = {
  /** How the line is drawn: a success, a failure, or a neutral hint. */
  kind: 'ok' | 'error' | 'info'
  text: string
}

export type Job = {
  /** True while a rewrite is running. */
  isWorking: boolean
  /** The draft as it was before the last rewrite, for Undo; null when none. */
  original: string | null
  /** The outcome of the last press, shown beside the button; absent when none. */
  note?: Note | null
}

declare module 'claude-code' {
  interface PluginState {
    'prompt-master': { job: Job }
  }
}
