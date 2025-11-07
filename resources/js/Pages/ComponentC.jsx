import React, {useContext} from 'react'
import { CountContext } from './UseReducerPlusUseContext'


function ComponentC() {

  const countContext = useContext(CountContext);

  return (
    <div>
      <button onClick={()=> countContext.countDispatch({type:"increment1", value:25})} >+25</button>

    </div>
  )
}

export default ComponentC