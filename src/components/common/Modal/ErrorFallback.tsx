import { getErrorMessage, type FallbackProps } from 'react-error-boundary'

export const ErrorFallback = ({ error, resetErrorBoundary }: FallbackProps) => {
  return (
    <div
      role="alert"
      className="bg-red-900/20 border border-red-500/50 rounded-lg p-6 text-center text-slate-300 max-w-md mx-auto"
    >
      <h2 className="text-2xl font-bold text-red-400 mb-4">¡Ups! Algo salió mal</h2>
      <p className="mb-4">Parece que hubo un problema al cargar los datos. Por favor, inténtalo de nuevo.</p>
      <pre className="bg-slate-800/50 p-2 rounded text-left text-sm text-red-300 whitespace-pre-wrap break-words mb-6">
        {getErrorMessage(error)}
      </pre>
      <button
        onClick={resetErrorBoundary}
        className="bg-cyan-700 hover:bg-cyan-800 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-colors duration-300"
      >
        Intentar de nuevo
      </button>
    </div>
  )
}
