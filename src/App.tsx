import { useEffect, useRef, useState } from 'react'
import './App.css'
import type { RandomUserResponse } from './types.d'

interface MappedUserResult {
  uuid: string
  imageUrl: string
  firstName: string
  lastName: string
  country: string
}

// Si en el futuro necesito algo mas que el uuid, lo agrego usando union type
type UserIdentity = Pick<MappedUserResult, 'uuid'>

function App() {
  const [users, setUsers] = useState<MappedUserResult[]>([])
  const [changeColorRow, setChangeColorRow] = useState(false)
  const [sorting, setSorting] = useState(false)
  const initialStateRef = useRef<MappedUserResult[]>([])

  useEffect(() => {
    fetch('https://randomuser.me/api/?format=json&seed=api&results=100&page=1')
      .then((response) => response.json())
      .then((data: RandomUserResponse) => {
        const mappedData = data.results.map((user) => {
          return {
            uuid: user.login.uuid,
            imageUrl: user.picture.thumbnail,
            firstName: user.name.first,
            lastName: user.name.last,
            country: user.location.country
          }
        })
        setUsers(mappedData)
        initialStateRef.current = mappedData
      })
      .catch((error) => console.log(error))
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
      <header className="p-6 flex flex-col items-center gap-6">
        <h1 className="text-4xl font-extrabold text-cyan-400 tracking-tight">Prueba Técnica</h1>
        <nav className="flex flex-wrap justify-center gap-4 items-center">
          <button
            onClick={handleChangeColorRow}
            className="bg-cyan-700 hover:bg-cyan-800 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-colors duration-300"
          >
            Colorear Filas
          </button>
          <button
            onClick={handleSortByCountry}
            className="bg-cyan-700 hover:bg-cyan-800 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-colors duration-300"
          >
            Ordenar País
          </button>
          <button
            onClick={handleResetInitialState}
            className="bg-cyan-700 hover:bg-cyan-800 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-colors duration-300"
          >
            Resetear todo
          </button>
          <form onSubmit={(event) => event.preventDefault()}>
            <label htmlFor="search"></label>
            <input
              type="search"
              id="search"
              placeholder="Filtrar por pais"
              name="search"
              className="bg-slate-800 border-2 border-slate-700 rounded-lg py-2 px-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
            />
          </form>
        </nav>
      </header>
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
