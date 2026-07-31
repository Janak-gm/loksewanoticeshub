'use client'

import { createContext, useContext, useState, useCallback, useEffect } from 'react'

interface Toast {
  id: string
  type: 'success' | 'error' | 'info' | 'warning'
  message: string
  action?: { label: string; onClick: () => void }
}

interface ToastContextValue {
  showToast: (toast: Omit<Toast, 'id'>) => void
  removeToast: (id: string) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const showToast = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).slice(2)
    setToasts(prev => [...prev, { ...toast, id }])
    
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 4000)
  }, [])

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={{ showToast, removeToast }}>
      {children}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used within ToastProvider')
  return context
}

interface ToastProps extends Toast {
  onClose: () => void
}

function Toast({ type, message, action, onClose }: ToastProps) {
  const styles = {
    success: 'toast-neo-success',
    error: 'toast-neo-error',
    info: 'toast-neo-info',
    warning: 'toast-neo-warning',
  }

  const icons = {
    success: '✓',
    error: '✕',
    info: 'ℹ️',
    warning: '⚠️',
  }

  return (
    <div className={`toast-neo ${styles[type]} p-4 flex items-center gap-3 min-w-[320px] max-w-md animate-slideUp`}>
      <span className="text-lg flex-shrink-0">{icons[type]}</span>
      <p className="flex-1 text-small">{message}</p>
      {action && (
        <button
          onClick={action.onClick}
          className="text-small font-bold hover:underline flex-shrink-0"
        >
          {action.label}
        </button>
      )}
      <button onClick={onClose} className="flex-shrink-0 font-bold hover:opacity-70">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  )
}

function ToastContainer({ toasts, onRemove }: { toasts: Toast[]; onRemove: (id: string) => void }) {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map(toast => (
        <Toast key={toast.id} {...toast} onClose={() => onRemove(toast.id)} />
      ))}
    </div>
  )
}
