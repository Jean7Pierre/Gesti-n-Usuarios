import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'
import { getData } from './api/users'
import type { MappedUserResult, UserIdentity } from './types.d'
import { Header } from './components/layout/header/Header'
import { UserList } from './components/layout/body/UserList'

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

  const handleDeleteUser = useCallback(({ uuid }: UserIdentity) => {
    setUsers((prevState) => prevState.filter((user) => user.uuid !== uuid))
  }, [])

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
        <UserList
          filterByCountry={filterByCountry}
          handleDeleteUser={handleDeleteUser}
          oddEvenRowColor={oddEvenRowColor}
        />
      </main>
    </>
  )
}

export default App
