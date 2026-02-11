import httpInstance from '@/utils/http'

export const DetailService = (id) => {
  return httpInstance.get('/goods', {
    params: {
      id,
    },
  })
}
