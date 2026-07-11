import type { LogEntry } from './types.d'

interface UserLogsTableProps {
  logs: LogEntry[]
}

/**
 * Componente para mostrar los logs de acciones del usuario en una tabla.
 */
export const UserLogsTable: React.FC<UserLogsTableProps> = ({ logs }) => {
  return (
    <div className="w-full p-4">
      <h2 className="text-2xl font-bold text-slate-200 mb-4">Logs del Usuario</h2>
      <div className="overflow-x-auto relative shadow-md sm:rounded-lg border border-slate-700 min-h-[50vh] overflow-y-auto">
        <table className="w-full text-sm text-left text-slate-400">
          <thead className="text-xs text-slate-300 uppercase bg-slate-700 sticky top-0">
            <tr>
              <th scope="col" className="py-3 px-6">
                Fecha
              </th>
              <th scope="col" className="py-3 px-6">
                Descripción de la Acción
              </th>
            </tr>
          </thead>
          <tbody>
            {logs?.length > 0 ? (
              logs?.map((log, index) => (
                <tr key={index} className="bg-slate-800 border-b border-slate-700 hover:bg-slate-600/50">
                  <td className="py-4 px-6 font-medium text-slate-50 whitespace-nowrap">
                    {log.date.toLocaleString('es-ES', {
                      year: 'numeric',
                      month: '2-digit',
                      day: '2-digit',
                      hour: '2-digit',
                      minute: '2-digit',
                      second: '2-digit'
                    })}
                  </td>
                  <td className="py-4 px-6">{log.description}</td>
                </tr>
              ))
            ) : (
              <tr className="bg-slate-800">
                <td colSpan={2} className="py-4 px-6 text-center text-slate-500">
                  No hay acciones registradas todavía.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
