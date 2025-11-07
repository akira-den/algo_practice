import React, {useReducer} from 'react'

const initialState = {
    firstCounter:0,
    secondCounter:10
}
const reducer = (state, action) => {
    switch(action.type) {
        case "increment1":
            return { ...state, firstCounter: state.firstCounter + action.value}
        case "decrement1":
            return { ...state, firstCounter: state.firstCounter - action.value}
        case "increment2":
            return { ...state, secondCounter: state.secondCounter + action.value}
        case "decrement2":
            return { ...state, secondCounter: state.secondCounter - action.value}
        case "reset":
            return initialState
        default:
            return state
    }
}

export default function UseReducerTest() {
    const [count, dispatch] = useReducer(reducer, initialState)
  return (
    <div>
        <h1>counter1:{count.firstCounter}</h1>
        <h1>counter2:{count.secondCounter}</h1>
        <button onClick={()=>dispatch({type: "increment1", value: 1})}>increment1</button>
        <button onClick={()=>dispatch({type: "decrement1", value: 1})}>decrement1</button>
        <button onClick={()=>dispatch({type: "increment2", value: 10})}>increment2</button>
        <button onClick={()=>dispatch({type: "decrement2", value: 10})}>decrement2</button>
        <button onClick={()=>dispatch({type:"reset"})}>reset</button>
    </div>
  )
}





// import React, {useReducer} from 'react'

// const initialState = 0
// const reducer = (state, action) => {
//     switch (action) {
//         case 'increment':
//             return ( state + 1 )
//         case 'decrement':
//             return ( state - 1 )
//         case 'reset':
//             return initialState
//         default :
//             return state  
//     }
// }


// export default function UseReducerTest() {
//     const [count, dispatch] = useReducer(reducer, initialState)

//   return (
//     <div>
//         <h1>counter:{count}</h1>
//         <button onClick={()=> dispatch("increment")}>increment</button>
//         <button onClick={()=> dispatch("decrement")}>decrement</button>
//         <button onClick={()=> dispatch("reset")}>reset</button>

//     </div>
//   )
// }





// import React, {useReducer, useEffect, useState} from 'react'

// const initialState =0
// const reducer = (state, action) => {
//     switch(action) {
//         case 'increment':
//             return state + 1
//         case 'decrement':
//             return state - 1
//         case 'reset':
//             return initialState
//         default:
//             return state
//     }
// }

// export default function UseReducerTest() {
//     const [count, dispatch] = useReducer(reducer, initialState)
//     const [time, setTime] = useState("12:00");

//     useEffect(() => {
//         console.log("rerendered");
        
//     },[count])

//   return (
//     <div>
//         <h1>カウント: {count}</h1>
//         <button onClick={() => dispatch('increment')}>increment</button>
//         <button onClick={() => dispatch('decrement')}>decrement</button>
//         <button onClick={() => dispatch('reset')}>reset</button>
//         <p>Time: {time}</p>
//         <button onClick={() => setTime(new Date().toLocaleTimeString())}>Update Time</button>
//     </div>
//   )
//}
