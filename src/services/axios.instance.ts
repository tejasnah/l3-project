import axios from 'axios'

const axiosInstance = axios.create({
    baseURL:"",
    headers:{
      "ngrok-skip-browser-warning": "69420"
    }
  })

export default axiosInstance