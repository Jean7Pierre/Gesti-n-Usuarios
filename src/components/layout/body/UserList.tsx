import { use, useCallback, useState, useMemo, useEffect } from 'react'
import type { GetDataResponse } from '../../../api/users'
import type { MappedUserResult, UserIdentity } from '../../../types.d'
import RowTable from './RowTable'
import { DeleteUserCommand } from '../../../commands/DeleteUserCommand'
import type { CommandManager } from '../../../commands/types.d'
import { useSort } from '../../../hooks/useSort'
import { SortBy } from '../../../constants/constants'
import { SortByCountryCommand } from '../../../commands/SortByCountryCommand'
import { SortByFirstNameCommand } from '../../../commands/SortByFirstNameCommand'
import { SortByLastNameCommand } from '../../../commands/SortByLastNameCommand'
import normalize from '../../../utils/normalize'

interface Props {
  oddEvenRowColor: string | null
  usersPromise: Promise<GetDataResponse>
  commandManager: CommandManager
  debounce: string
  isStale: boolean
}

//type SortByTS = (typeof SortBy)[keyof typeof SortBy]

export const UserList: React.FC<Props> = ({
  usersPromise,
  oddEvenRowColor,
  commandManager,
  debounce,
  isStale
}) => {
  const users = use(usersPromise)
  const [deletedUserIds, setDeletedUserIds] = useState<Set<string>>(new Set())
  //usando contexto global
  const { sortBy, setSortBy } = useSort()

  // 3. Cuando la promesa principal cambia (ej. Botón Resetear), limpiamos los eliminados
  useEffect(() => {
    setDeletedUserIds(new Set())
  }, [usersPromise])

  const handleDeleteUser = useCallback((user: UserIdentity) => {
    const deleteReceiver = ({ uuid }: UserIdentity) => {
      setDeletedUserIds((prevSet) => {
        const newSet = new Set(prevSet)
        newSet.add(uuid)
        return newSet
      })
    }
    const command = new DeleteUserCommand(deleteReceiver, { uuid: user.uuid })
    commandManager.executeCommand(command)
  }, [])

  // 5. Filtramos los usuarios originales removiendo los que están en el Set de eliminados
  const activeUsers = useMemo(() => {
    return users.filter((user) => !deletedUserIds.has(user.uuid))
  }, [users, deletedUserIds])

  //diccionario para ordenar usuarios
  const SORT_STRATEGIES = {
    [SortBy.NONE]: (activeUsers: MappedUserResult[]) => activeUsers,
    [SortBy.FIRSTNAME]: (users: MappedUserResult[]) =>
      users.toSorted((a, b) => a.firstName.localeCompare(b.firstName)),
    [SortBy.LASTNAME]: (users: MappedUserResult[]) =>
      users.toSorted((a, b) => a.lastName.localeCompare(b.lastName)),
    [SortBy.COUNTRY]: (users: MappedUserResult[]) =>
      users.toSorted((a, b) => a.country.localeCompare(b.country))
  }

  const sortedByTable = (activeUsers: MappedUserResult[]) => {
    return SORT_STRATEGIES[sortBy](activeUsers)
  }

  // 6. Aplicamos tu lógica de ordenamiento sobre los usuarios activos
  const filterByCountry =
    debounce === ''
      ? sortedByTable(activeUsers)
      : sortedByTable(activeUsers).filter((user) => normalize(user.country).includes(normalize(debounce)))

  return (
    <table className={`w-full max-w-6xl border-collapse ${isStale ? 'opacity-60' : 'opacity-100'}`}>
      <thead className="bg-slate-800">
        <tr>
          <th className="p-4 font-bold uppercase text-slate-400 border-b-2 border-slate-700 text-left">
            Foto
          </th>
          <th
            onClick={() => {
              const newSort = sortBy === SortBy.FIRSTNAME ? SortBy.NONE : SortBy.FIRSTNAME
              const sortByName = new SortByFirstNameCommand(setSortBy, newSort)
              commandManager.executeCommand(sortByName)
            }}
            className="p-4 font-bold uppercase text-slate-400 border-b-2 border-slate-700 text-left"
          >
            Nombre
          </th>
          <th
            onClick={() => {
              const newSort = sortBy === SortBy.LASTNAME ? SortBy.NONE : SortBy.LASTNAME
              const sortByLastName = new SortByLastNameCommand(setSortBy, newSort)
              commandManager.executeCommand(sortByLastName)
            }}
            className="p-4 font-bold uppercase text-slate-400 border-b-2 border-slate-700 text-left"
          >
            Apellido
          </th>
          <th
            onClick={() => {
              const newSort = sortBy === SortBy.COUNTRY ? SortBy.NONE : SortBy.COUNTRY
              const sortByCountry = new SortByCountryCommand(setSortBy, newSort)
              commandManager.executeCommand(sortByCountry)
            }}
            className="p-4 font-bold uppercase text-slate-400 border-b-2 border-slate-700 text-left"
          >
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
