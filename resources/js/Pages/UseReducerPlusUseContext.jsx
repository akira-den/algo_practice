import React, {useReducer, createContext, useState} from 'react'
import ComponentA from './ComponentA'
import ComponentB from './ComponentB'
import ComponentC from './ComponentC'

const initialState = {
    firstCounter: 0,
    mogeCounter: 1000,
}

const reducer = (state, action) => {
    switch(action.type) {
        case "increment1":
            return { ...state, firstCounter: state.firstCounter + action.value}
        case "decrement1":
            return { ...state, firstCounter: state.firstCounter - action.value}
        case "reset":
            return initialState
        case "mogeup":
            return { ...state, mogeCounter: state.mogeCounter + 99 }
        case "mogedown":
            return { ...state, mogeCounter: state.mogeCounter - 99 }
        case "mogereset":
            return initialState
        default:
            return state
    }
}

export const CountContext = createContext()

function UseReducerPlusUseContext() {
    const [count, dispatch] = useReducer(reducer, initialState)

  return (
    <div>
        <h1>カウント：{count.firstCounter}</h1>
        <h1>mogeカウント：{count.mogeCounter}</h1>
        <CountContext.Provider 
            value={{countState: count, countDispatch: dispatch}}>
            <ComponentA />
            <ComponentB />
            <ComponentC />
        </CountContext.Provider>
    </div>
  )
}

export default UseReducerPlusUseContext