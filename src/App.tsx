import { useState } from 'react'
import './App.css'
import datos from './mock/api-mock.json'
import type { RandomUserResponse, UserResult } from './types'

const RESPONSE_API = datos as RandomUserResponse

function App() {
  const [users] = useState<UserResult[]>(RESPONSE_API.results)

  return (
    <>
      <header className="p-6 flex flex-col items-center gap-6">
        <h1 className="text-4xl font-extrabold text-cyan-400 tracking-tight">Prueba Técnica</h1>
        <nav className="flex flex-wrap justify-center gap-4 items-center">
          <button className="bg-cyan-700 hover:bg-cyan-800 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-colors duration-300">
            Colorear Filas
          </button>
          <button className="bg-cyan-700 hover:bg-cyan-800 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-colors duration-300">
            Ordenar País
          </button>
          <button className="bg-cyan-700 hover:bg-cyan-800 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-colors duration-300">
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
            {users.map((user) => {
              return (
                <tr
                  key={user.login.uuid}
                  className="border-b border-slate-800 hover:bg-slate-700/50 transition-colors duration-200 text-slate-300"
                >
                  <td className="p-4">
                    <img
                      className="rounded-full w-12 h-12 object-cover"
                      src={user.picture.thumbnail}
                      alt={`Image's ${user.name.first}-${user.location.city}`}
                    />
                  </td>
                  <td className="p-4 align-middle text-left">{user.name.first}</td>
                  <td className="p-4 align-middle text-left">{user.name.last}</td>
                  <td className="p-4 align-middle text-left">{user.location.country}</td>
                  <td className="p-4 align-middle text-left">
                    <button className="bg-red-700 hover:bg-red-800 text-white font-semibold py-1 px-3 rounded-lg shadow-sm transition-colors duration-300">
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
