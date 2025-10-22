import axios from "axios";
export const fetchUsers= async ()=>{
    try{
        const res= await axios.get("https://randomuser.me/api/?results=5")
        return (res.data.results)
    }catch(error){
        console.error("Error",error.message)
        return[];
    }
} 

