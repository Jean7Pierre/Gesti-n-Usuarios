export function mapCollection<T, R>(data: T[], mapFn: (param: T) => R): R[] {
  return data.map(mapFn)
}
