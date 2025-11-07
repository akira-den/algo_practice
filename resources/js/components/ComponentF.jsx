import React, {useContext} from 'react'
import { UserContext, LanguageContext } from '../Practice/ContextTest'

export default function ComponentF() {
    const user = useContext(UserContext)
    const Language = useContext(LanguageContext)

  return (
    <div>{user.name} : {Language}</div> 
  )
}