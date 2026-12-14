import { ApolloProvider } from '@apollo/client/react'
import { render } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { crearClienteApollo } from '../graphql/client.js'
import App from '../App.jsx'

export function renderConRouter(ui, { rutaInicial = '/' } = {}) {
  return render(
    <MemoryRouter initialEntries={[rutaInicial]}>{ui}</MemoryRouter>,
  )
}

export function renderConApolloYRouter(
  ui,
  { rutaInicial = '/', path = '/' } = {},
) {
  const client = crearClienteApollo()

  return {
    client,
    ...render(
      <ApolloProvider client={client}>
        <MemoryRouter initialEntries={[rutaInicial]}>
          <Routes>
            <Route path={path} element={ui} />
          </Routes>
        </MemoryRouter>
      </ApolloProvider>,
    ),
  }
}

export function renderApp(ruta = '/') {
  const client = crearClienteApollo()

  return {
    client,
    ...render(
      <ApolloProvider client={client}>
        <MemoryRouter initialEntries={[ruta]}>
          <App />
        </MemoryRouter>
      </ApolloProvider>,
    ),
  }
}
