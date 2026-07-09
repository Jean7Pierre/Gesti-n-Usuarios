import type { MappedUserResult, UserIdentity } from '../../../types.d'
import { RowTable } from './RowTable'

interface Props {
  filterByCountry: MappedUserResult[]
  handleDeleteUser: ({ uuid }: UserIdentity) => void
  oddEvenRowColor: string | null
}

export const UserList: React.FC<Props> = ({ filterByCountry, handleDeleteUser, oddEvenRowColor }) => {
  return (
    <table className="w-full max-w-6xl border-collapse">
      <thead className="bg-slate-800">
        <tr>
          <th className="p-4 font-bold uppercase text-slate-400 border-b-2 border-slate-700 text-left">
            Foto
          </th>
          <th className="p-4 font-bold uppercase text-slate-400 border-b-2 border-slate-700 text-left">
            Nombre
          </th>
          <th className="p-4 font-bold uppercase text-slate-400 border-b-2 border-slate-700 text-left">
            Apellido
          </th>
          <th className="p-4 font-bold uppercase text-slate-400 border-b-2 border-slate-700 text-left">
            Pais
          </th>
          <th className="p-4 font-bold uppercase text-slate-400 border-b-2 border-slate-700 text-left">
            Acciones
          </th>
        </tr>
      </thead>
      <tbody>
        {filterByCountry.map((user) => {
          return (
            <RowTable
              key={user.uuid}
              user={user}
              handleDeleteUser={handleDeleteUser}
              oddEvenRowColor={oddEvenRowColor}
            />
          )
        })}
      </tbody>
    </table>
  )
}
