import React, {useContext} from 'react'
import { CountContext } from './UseReducerPlusUseContext'

function ComponentB() {
  const countContext = useContext(CountContext)


  return (
    <>
      <button onClick={()=>{countContext.countDispatch({type:"mogeup", value:10})}}>mogeup</button>
      <button onClick={()=>{countContext.countDispatch({type:"mogedown", value:10})}}>mogedown</button>
      <button onClick={()=>{countContext.countDispatch({type:"mogereset"})}}>mogeReset</button>
    </>
  )
}

export default ComponentB