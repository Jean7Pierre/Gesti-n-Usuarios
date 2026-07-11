import { Suspense, useDeferredValue, useEffect, useState, useTransition } from 'react'
import './App.css'
import { fetchData, refetchData } from './api/users'
import { Header } from './components/layout/header/Header'
import { UserList } from './components/layout/body/UserList'
import { ErrorBoundary } from 'react-error-boundary'
import { Loading } from './components/common/Loading/Loading'
import { ErrorFallback } from './components/common/Modal/ErrorFallback'
import { URL_API } from './constants/constants'
import { CommandManager } from './patterns/Command'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { UserLogsTable } from './components/features/UserLogs'
import { ChangeColorRowCommand } from './commands/ChangeColorRowCommand'
import { RetryCommand } from './commands/RetryCommand'
import { useSearch } from './hooks/useSearch'
import { uiNotificationStore } from './observers/UINotification'
import { ToastContainer } from './components/features/ToastContainer'

function App() {
  const [changeColorRow, setChangeColorRow] = useState(false)
  const [usersPromise, setUsersPromise] = useState(() =>
    fetchData({ URL_API: 'https://randomuser.me/api/?format=json&seed=api&results=100&page=1' })
  )
  const [isPending, startTransition] = useTransition()
  const [resetKey, setResetKey] = useState(0)
  const { search } = useSearch()
  const deferredQuery = useDeferredValue(search)

  const [commandManager] = useState(() => new CommandManager())
  //const [notificationObserver] = useState(() => uiNotificationStore)

  const handleChangeColorRow = () => {
    const ChangeColorRow = new ChangeColorRowCommand(setChangeColorRow)
    commandManager.executeCommand(ChangeColorRow)
  }

  const oddEvenRowColor = changeColorRow ? 'odd:bg-slate-900/50 even:bg-stone-950/50' : null
  //const isStale = search !== deferredQuery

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

  useEffect(() => {
    // 1. Configuración del atajo de teclado (Undo)
    const undo = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.key.toLowerCase() === 'z') {
        event.preventDefault()
        commandManager.undoLastCommand()
      }
    }
    window.addEventListener('keydown', undo)

    // 2. Suscripción a la tienda de notificaciones (Patrón Observer)
    commandManager.attach(uiNotificationStore)

    // 3. Única función de limpieza para ambos servicios
    return () => {
      window.removeEventListener('keydown', undo)
      commandManager.detach(uiNotificationStore)
    }
  }, [commandManager])

  return (
    <BrowserRouter>
      <ToastContainer />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header
                handleChangeColorRow={handleChangeColorRow}
                handleResetInitialState={handleResetInitialState}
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
                      //isStale={isStale}
                      oddEvenRowColor={oddEvenRowColor}
                      usersPromise={usersPromise}
                      commandManager={commandManager}
                      debounce={deferredQuery}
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
