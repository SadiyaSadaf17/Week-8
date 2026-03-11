import {create} from "zustand"
// create store

export const useTest=create((set)=>({
    //staate
    x:10,
    y:20,
    user:{
        name:"ravi",
        age:20
    },
        //functions to modify state
        incrementX:()=>set((state)=>({x:state.x+1})),
         incrementY:()=>set((state)=>({y:state.y+1})),
        decrementX:()=>set(state=>({x:state.x-1})),
        incrementYByValue:(v)=>set(state=>({y:state.y+v})),
        updateUser:()=>set(state=>({user:{...state.user,age:30}}))
}))   //it returns a hook so we we use "useTest"