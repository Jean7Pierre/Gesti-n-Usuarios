import { Suspense, useState, useTransition } from 'react'
import './App.css'
import { fetchData, refetchData } from './api/users'
import { Header } from './components/layout/header/Header'
import { UserList } from './components/layout/body/UserList'
import { ErrorBoundary } from 'react-error-boundary'
import { Loading } from './components/common/Loading/Loading'
import { ErrorFallback } from './components/common/Modal/ErrorFallback'
import { URL_API } from './constants/constants'
import { CommandManager } from './patterns/Command'
import { SortByCountryCommand } from './commands/SortByCountryCommand'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { UserLogsTable } from './components/features/UserLogs'
import { ChangeColorRowCommand } from './commands/ChangeColorRowCommand'
import { RetryCommand } from './commands/RetryCommand'

function App() {
  const [changeColorRow, setChangeColorRow] = useState(false)
  const [sorting, setSorting] = useState(false)
  const [usersPromise, setUsersPromise] = useState(() =>
    fetchData({ URL_API: 'https://randomuser.me/api/?format=json&seed=api&results=100&page=1' })
  )
  const [isPending, startTransition] = useTransition()
  const [resetKey, setResetKey] = useState(0)

  const [commandManager] = useState(() => new CommandManager())

  const handleChangeColorRow = () => {
    const ChangeColorRow = new ChangeColorRowCommand(setChangeColorRow, changeColorRow)
    commandManager.executeCommand(ChangeColorRow)
  }

  const oddEvenRowColor = changeColorRow ? 'odd:bg-slate-900/50 even:bg-stone-950/50' : null
  /*
  const handleSortByCountry = () => {
    const SortByCountry = new SortByCountryCommand(setSorting, sorting)
    commandManager.executeCommand(SortByCountry)
  }
*/
  const handleResetInitialState = () => {
    startTransition(() => {
      setResetKey((prevKey) => prevKey + 1)
      setUsersPromise(fetchData({ URL_API }))
    })
  }

  const handleRetry = () => {
    const retryReceiver = (url: string) => {
      startTransition(() => {
        setUsersPromise(refetchData({ URL_API: url }))
      })
    }
    const retry = new RetryCommand(retryReceiver, URL_API)
    commandManager.executeCommand(retry)
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header
                handleChangeColorRow={handleChangeColorRow}
                handleResetInitialState={handleResetInitialState}
                //handleSortByCountry={handleSortByCountry}
                isPending={isPending}
              />
              <main className={`flex justify-center p-4 ${isPending ? 'opacity-60' : 'opacity-100'}`}>
                <ErrorBoundary
                  onReset={handleRetry}
                  resetKeys={[usersPromise]}
                  fallbackRender={ErrorFallback}
                >
                  <Suspense fallback={<Loading />}>
                    <UserList
                      key={resetKey}
                      sorting={sorting}
                      oddEvenRowColor={oddEvenRowColor}
                      usersPromise={usersPromise}
                      commandManager={commandManager}
                    />
                  </Suspense>
                </ErrorBoundary>
              </main>
            </>
          }
        />
        <Route path="/logs" element={<UserLogsTable logs={commandManager.getHistory()} />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
