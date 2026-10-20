import api from '../../utils/axios'

async function sendMessage(payload) {
  try {
    const {data} = await api.post("/api/agent/chat",payload)
    return data
  } 
  catch (error) {
    console.error(error.response?.data?.message || error.message)
    return null
  }
}

export default sendMessage