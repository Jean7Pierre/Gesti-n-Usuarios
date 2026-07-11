import React, { useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { uiNotificationStore } from '../../observers/UINotification'

export const ToastContainer: React.FC = () => {
  // useSyncExternalStore escucha los cambios del store de forma nativa y óptima
  const toasts = useSyncExternalStore(uiNotificationStore.subscribe, uiNotificationStore.getSnapshot)

  if (toasts.length === 0) return null
  return createPortal(
    <>
      <style>
        {`
          @keyframes fadeInSlideIn {
            from {
              opacity: 0;
              transform: translateX(100%);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
        `}
      </style>
      <div
        style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            style={{
              background: '#1e293b', // slate-800
              color: '#e2e8f0', // slate-200
              padding: '16px',
              borderRadius: '8px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
              borderLeft: '4px solid #0891b2', // cyan-600
              animation: 'fadeInSlideIn 0.3s ease-out'
            }}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </>,
    document.body // Inyección global en el DOM
  )
}
