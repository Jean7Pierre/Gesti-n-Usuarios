import { useState } from 'react'
import { ButtonLog } from '../../common/Buttons/Button'
import { useSort } from '../../../hooks/useSort'
import { SortBy } from '../../../constants/constants'
import { useSearch } from '../../../hooks/useSearch'

interface Props {
  handleChangeColorRow: () => void
  handleResetInitialState: () => void
  isPending: boolean
}

export const Header: React.FC<Props> = ({ handleChangeColorRow, handleResetInitialState, isPending }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { sortBy, setSortBy } = useSort()
  const { search, setSearch } = useSearch()

  const handleSetIsMenuOpen = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.currentTarget.value)
  }

  return (
    <header className="p-6 flex flex-col items-center gap-6">
      <div className="relative w-full flex justify-center items-center">
        <h1 className="text-4xl font-extrabold text-cyan-400 tracking-tight">Prueba Técnica</h1>
        <ButtonLog handleSetIsMenuOpen={handleSetIsMenuOpen} isMenuOpen={isMenuOpen}>
          Logs del usuario
        </ButtonLog>
      </div>
      <nav className="flex flex-wrap justify-center gap-4 items-center">
        <button
          onClick={handleChangeColorRow}
          className="bg-cyan-700 hover:bg-cyan-800 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-colors duration-300"
        >
          Colorear Filas
        </button>
        <button
          onClick={() => {
            const newSort = sortBy === SortBy.COUNTRY ? SortBy.NONE : SortBy.COUNTRY
            setSortBy(newSort)
          }}
          className="bg-cyan-700 hover:bg-cyan-800 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-colors duration-300"
        >
          Ordenar País
        </button>
        <button
          onClick={handleResetInitialState}
          disabled={isPending}
          //className="bg-cyan-700 hover:bg-cyan-800 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-colors duration-300"
          className="bg-cyan-700 text-white font-semibold py-2 px-4 rounded-lg hover:bg-cyan-800 transition-colors disabled:bg-blue-400 flex justify-center items-center"
        >
          {isPending ? (
            <>
              <svg
                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Reseteando...
            </>
          ) : (
            'Resetear Todo'
          )}
        </button>
        <form onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="search"></label>
          <input
            onChange={(event) => handleSearch(event)}
            value={search}
            type="search"
            id="search"
            placeholder="Filtrar por pais"
            name="search"
            className="bg-slate-800 border-2 border-slate-700 rounded-lg py-2 px-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
          />
        </form>
      </nav>
    </header>
  )
}
