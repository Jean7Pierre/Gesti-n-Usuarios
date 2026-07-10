import { useNavigate } from 'react-router-dom'

interface Props {
  handleSetIsMenuOpen: () => void
  isMenuOpen: boolean
  children: string
}

export const ButtonLog: React.FC<Props> = ({ handleSetIsMenuOpen, isMenuOpen, children }) => {
  const navigate = useNavigate()
  return (
    <div className="absolute right-0">
      <button
        onClick={handleSetIsMenuOpen}
        className="p-2 rounded-md text-cyan-400 hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
        aria-label="Abrir menú de opciones"
      >
        <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
        </svg>
      </button>
      {isMenuOpen && (
        <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-slate-800 ring-1 ring-black ring-opacity-5 z-10">
          <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
            <button
              onClick={() => navigate('/logs')}
              className="block w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-700"
              role="menuitem"
            >
              {children}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
