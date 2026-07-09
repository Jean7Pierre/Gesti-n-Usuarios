import { useState } from 'react'
import './App.css'
import datos from './mock/api-mock.json'
import type { RandomUserResponse, UserResult } from './types'

const RESPONSE_API = datos as RandomUserResponse

function App() {
  const [users] = useState<UserResult[]>(RESPONSE_API.results)

  return (
    <>
      <header>
        <h1>Prueba Técnica</h1>
        <nav>
          <button>Colorear Filas</button>
          <button>Ordenar País</button>
          <button>Resetear todo</button>
          <form onSubmit={(event) => event.preventDefault()}>
            <label htmlFor="search"></label>
            <input type="search" id="search" placeholder="Filtrar por pais" name="search" />
          </form>
        </nav>
      </header>
      <main>
        <table>
          <thead>
            <tr>
              <th>Foto</th>
              <th>Nombre</th>
              <th>Apellido</th>
              <th>Pais</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => {
              return (
                <tr>
                  <td>
                    <img
                      src={user.picture.thumbnail}
                      alt={`Image's ${user.name.first}-${user.location.city}`}
                    />
                  </td>
                  <td>{user.name.first}</td>
                  <td>{user.name.last}</td>
                  <td>{user.location.country}</td>
                  <td>
                    <button>Borrar</button>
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
