import type { MappedUserResult, UserIdentity } from '../../../types.d'
import React from 'react'

interface Props {
  user: MappedUserResult
  oddEvenRowColor: string | null
  handleDeleteUser: ({ uuid }: UserIdentity) => void
}

const RowTable: React.FC<Props> = React.memo(({ user, oddEvenRowColor, handleDeleteUser }) => {
  return (
    <tr
      key={user.uuid}
      className={`${oddEvenRowColor} border-b border-slate-800 hover:bg-slate-700/50 transition-colors duration-200 text-slate-300`}
    >
      <td className="p-4">
        <img
          className="rounded-full w-12 h-12 object-cover"
          src={user.imageUrl}
          alt={`Image's ${user.firstName}-${user.country}`}
        />
      </td>
      <td className="p-4 align-middle text-left">{user.firstName}</td>
      <td className="p-4 align-middle text-left">{user.lastName}</td>
      <td className="p-4 align-middle text-left">{user.country}</td>
      <td className="p-4 align-middle text-left">
        <button
          onClick={() => handleDeleteUser({ uuid: user.uuid })}
          className="bg-red-700 hover:bg-red-800 text-white font-semibold py-1 px-3 rounded-lg shadow-sm transition-colors duration-300"
        >
          Borrar
        </button>
      </td>
    </tr>
  )
})

export default RowTable
