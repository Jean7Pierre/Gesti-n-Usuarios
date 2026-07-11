import type { LogEntry } from './types.d'

interface UserLogsTableProps {
  logs: LogEntry[]
}

/**
 * Componente para mostrar los logs de acciones del usuario en una tabla.
 */
export const UserLogsTable: React.FC<UserLogsTableProps> = ({ logs }) => {
  return (
    <div className="w-[95%] lg:w-[80%] mx-auto p-4">
      <h2 className="text-3xl font-bold text-slate-100 mb-6 text-center">Registro de Actividad</h2>
      <div className="overflow-y-hidden overflow-x-hidden rounded-lg border border-slate-800 min-h-[50vh]">
        <table className="w-full text-sm text-left text-slate-400">
          <thead className="text-xs text-slate-400 uppercase bg-slate-800/50 sticky top-0 backdrop-blur-sm">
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
                <tr
                  key={index}
                  className="bg-slate-900/50 border-b border-slate-800 hover:bg-slate-800/50 transition-all duration-200 ease-out hover:scale-[1.02] hover:text-base"
                >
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
              <tr className="bg-slate-900">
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
