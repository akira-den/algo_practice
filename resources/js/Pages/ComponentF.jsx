import { React, useContext } from 'react'
import { BandContext, LanguageContext, UserContext } from './UseContextTest'


function ComponentF() {
  const user = useContext(UserContext)
  const language = useContext(LanguageContext)
  const band = useContext(BandContext)

  return (
    <div>
      <p>バンド名：{band.name} | デビュー：{band.debut}年 | 代表曲：{band.song}</p>
      {/* <BandContext.Consumer>
        {
          band => {
            return (
              <p>Band name : {band.name}</p>
            )
          }
        }
      </BandContext.Consumer> */}

      {/* <p>User:{user.name} | 言語:{language}</p> */}
      
      {/* <UserContext.Consumer>
        {
          user => {
            return (
              <LanguageContext.Consumer>
                {language => {
                  return <h1>{user.name}様 : {user.age}歳 : {language} </h1> 
                }
                }
              </LanguageContext.Consumer>
            )
          }
        }
      </UserContext.Consumer> */}
    </div>
  )
}

export default ComponentF