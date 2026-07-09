import type { MappedUserResult, RandomUserResponse, TRecord } from '../types.d'
import { mapCollection } from '../utils/mappers/DataMapper'

export type GetDataResponse = MappedUserResult[] | []

export async function getData(): Promise<GetDataResponse> {
  const response = await fetch('https://randomuser.me/api/?format=json&seed=api&results=100&page=1')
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
