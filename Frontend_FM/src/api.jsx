let baseurl="http://localhost:5000/api"

export const signup=async(data)=>{
    try{
        let res=await fetch(`${baseurl}/users/signup`,{
            method:"POST",
            mode:"cors",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(data)
        })
        let result=await res.json()
        return result
    }catch(err){
        console.log(err)
    }
}
export const login=async(data)=>{
    try{
        let res=await fetch(`${baseurl}/users/login`,{
            method:"POST",
            mode:"cors",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(data)
        })
        let result=await res.json()
        return result
    }catch(err){
        console.log(err)
    }
}