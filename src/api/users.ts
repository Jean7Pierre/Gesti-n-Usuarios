import type { MappedUserResult, RandomUserResponse, TRecord } from '../types.d'
import { mapCollection } from '../utils/mappers/DataMapper'

export type GetDataResponse = MappedUserResult[] | []

async function getData({ URL_API }: { URL_API: string }): Promise<GetDataResponse> {
  const response = await fetch(URL_API)
  if (!response.ok) {
    throw new Error('Error al conectar con el servidor')
  }
  const data = (await response.json()) as RandomUserResponse

  if (!Array.isArray(data.results)) throw new Error('Error en la respuesta de la API')
  if (data.results.length === 0) return []

  const mappedData = mapCollection<TRecord, MappedUserResult>(data.results, (data) => {
    return {
      uuid: data.login.uuid,
      firstName: data.name.first,
      lastName: data.name.last,
      country: data.location.country,
      imageUrl: data.picture.thumbnail
    }
  })

  return mappedData
}

const cache = new Map<string, Promise<GetDataResponse>>()

export function fetchData({ URL_API }: { URL_API: string }): Promise<GetDataResponse> {
  if (!cache.has(URL_API)) {
    const promise = getData({ URL_API }).catch((error) => {
      // Si falla, limpiamos el caché para permitir reintentos futuros
      cache.delete(URL_API)
      throw error
    })

    cache.set(URL_API, promise)
  }

  return cache.get(URL_API)!
}

export function refetchData({ URL_API }: { URL_API: string }) {
  cache.delete(URL_API)
  return fetchData({ URL_API })
}
