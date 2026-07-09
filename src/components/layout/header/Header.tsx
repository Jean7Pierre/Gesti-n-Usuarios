interface Props {
  handleChangeColorRow: () => void
  handleSortByCountry: () => void
  handleResetInitialState: () => void
}

export const Header: React.FC<Props> = ({
  handleChangeColorRow,
  handleResetInitialState,
  handleSortByCountry
}) => {
  return (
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
  )
}
