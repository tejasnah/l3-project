import axiosInstance from "./axios.instance"

const suppliers = async()=>{
    const {data} = await axiosInstance.get('')
    return data
}