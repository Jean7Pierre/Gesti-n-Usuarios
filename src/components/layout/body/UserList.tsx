import { use, useCallback, useState, useMemo, useEffect } from 'react'
import type { GetDataResponse } from '../../../api/users'
import type { UserIdentity } from '../../../types.d'
import RowTable from './RowTable'

interface Props {
  sorting: boolean
  oddEvenRowColor: string | null
  usersPromise: Promise<GetDataResponse>
}

export const UserList: React.FC<Props> = ({ usersPromise, sorting, oddEvenRowColor }) => {
  const users = use(usersPromise)
  const [deletedUserIds, setDeletedUserIds] = useState<Set<string>>(new Set())

  // 3. Cuando la promesa principal cambia (ej. Botón Resetear), limpiamos los eliminados
  useEffect(() => {
    setDeletedUserIds(new Set())
  }, [usersPromise])

  // 4. Modificamos la función para que solo agregue el UUID al Set
  const handleDeleteUser = useCallback(({ uuid }: UserIdentity) => {
    setDeletedUserIds((prevSet) => {
      const newSet = new Set(prevSet)
      newSet.add(uuid)
      return newSet
    })
  }, [])

  // 5. Filtramos los usuarios originales removiendo los que están en el Set de eliminados
  const activeUsers = useMemo(() => {
    return users.filter((user) => !deletedUserIds.has(user.uuid))
  }, [users, deletedUserIds])

  // 6. Aplicamos tu lógica de ordenamiento sobre los usuarios activos
  const filterByCountry = sorting
    ? activeUsers.toSorted((a, b) => a.country.localeCompare(b.country))
    : activeUsers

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
