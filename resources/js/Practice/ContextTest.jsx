//　練習
// 要：　ComponentC > ComponentE > ComponentF
// ComponentCへ user, languageというステートを渡す。
// useContextを用いて　ComponentFにて　user, languageを取り出して表示

import React, { createContext, useState } from 'react'
import ComponentC from '../components/ComponentC'

export const UserContext = createContext()
export const LanguageContext = createContext()

export default function ContextTest() {
    const [user, setUser] = useState({name: 'yamada', age: '32'})
    const [language, setLanguage] = useState('日本語')

  return (
    <div>
        <h1>もげー</h1>
        <UserContext.Provider value={user}>
            <LanguageContext.Provider value={language}>
                <ComponentC />
            </LanguageContext.Provider>
        </UserContext.Provider> 
    </div>
  )
}