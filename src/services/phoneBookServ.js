import axios from 'axios';

const baseUrl = '/api/persons';

const getNumbers = () =>{
    return axios.get(baseUrl).then(response => response.data)
}

const addNumber = (personObj) =>{
    return axios.post(baseUrl,personObj).then(response => response.data);
}

const deleteNumber = (id) =>{
    return axios.delete(`${baseUrl}/${id}`).then(response => response.data);
}


const updateNumber = (id,number) =>{
    return axios.put(`${baseUrl}/${id}`,{number}).then(response => response.data)
}




export default {addNumber, getNumbers, deleteNumber, updateNumber}