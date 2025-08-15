import { useQuery } from '@tanstack/react-query'
import { http } from './http'

export function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: async () => (await http.get('/users')).data,
  })
}
