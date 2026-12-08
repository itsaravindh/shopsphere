import axios from 'axios'

const api = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 15000,
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isCancel(error)) return Promise.reject(error)

    const status = error.response?.status
    let message = 'Something went wrong. Please try again.'
    if (!error.response) message = 'Unable to reach the server. Check your internet connection.'
    else if (status === 404) message = 'We could not find what you were looking for.'
    else if (status === 429) message = 'Too many requests. Please wait a few seconds and retry.'

    const friendly = new Error(message)
    friendly.status = status
    return Promise.reject(friendly)
  },
)

export default api
