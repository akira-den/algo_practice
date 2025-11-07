import { Link, Head } from '@inertiajs/react';
import { React, useState, useEffect, createContext } from 'react';
import ComponentC from './ComponentC';

export const UserContext = createContext()
export const LanguageContext = createContext()

export const BandContext = createContext();

export default function UseContextTest() {

    const [user, setUser] = useState({ name:'tanaka', age:54})
    const [language, setLanguage] = useState('日本語')

    const [band, setBand] = useState({name:"metalica", debut:1980, song:"enter sandman"})

  return (
    <div>
        {/* <UserContext.Provider value={user}> */}
            <LanguageContext.Provider value={language}>
                <BandContext.Provider value={band}>
                    <ComponentC />
                </BandContext.Provider>
            </LanguageContext.Provider>
        {/* </UserContext.Provider> */}

    </div>
  )
}