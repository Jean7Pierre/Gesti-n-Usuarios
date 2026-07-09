import { useEffect, useRef, useState } from 'react'
import './App.css'
import { getData } from './api/users'
import type { MappedUserResult, UserIdentity } from './types'
import { Header } from './components/layout/header/Header'

function App() {
  const [users, setUsers] = useState<MappedUserResult[]>([])
  const [changeColorRow, setChangeColorRow] = useState(false)
  const [sorting, setSorting] = useState(false)
  const initialStateRef = useRef<MappedUserResult[]>([])

  useEffect(() => {
    getData()
      .then((data) => {
        setUsers(data)
        initialStateRef.current = data
      })
      .catch((err) => console.log(err))
  }, [])

  const handleChangeColorRow = () => {
    setChangeColorRow(!changeColorRow)
  }

  const oddEvenRowColor = changeColorRow ? 'odd:bg-slate-900/50 even:bg-stone-950/50' : null

  const handleSortByCountry = () => {
    setSorting(!sorting)
  }

  const filterByCountry = sorting ? users.toSorted((a, b) => a.country.localeCompare(b.country)) : users

  const handleDeleteUser = ({ uuid }: UserIdentity) => {
    setUsers((prevState) => prevState.filter((user) => user.uuid !== uuid))
  }

  const handleResetInitialState = () => {
    setUsers(initialStateRef.current)
  }

  return (
    <>
      <Header
        handleChangeColorRow={handleChangeColorRow}
        handleResetInitialState={handleResetInitialState}
        handleSortByCountry={handleSortByCountry}
      />
      <main className="flex justify-center p-4">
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
            })}
          </tbody>
        </table>
      </main>
    </>
  )
}

export default App
