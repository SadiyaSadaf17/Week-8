import {useState} from 'react'
import { UserContext } from './UserContext'

function UserContextProvider({children}) {
    //state
    const [user,setUser] = useState({name:'sadiya',age:'20',email:'sadaf123@gmail.com'})
    const changeUser=()=>{
        setUser(prevUser=>({
            ...prevUser,age:18}))
    }
    return(
        <UserContext.Provider value={{user,changeUser}}>
                {children}
            </UserContext.Provider>
    )

}

export default UserContextProvider