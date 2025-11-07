// 練習　：　カスタムフック
// FirstName: LastNameのInputBox、送信ボタンとリセットボタンを用意。
// 送信を押すと「こんにちは Tanaka Akiraさん」とalert表示。
// これを　firstName, LastNameをそれぞれステートに、更にbindFirstName, resetFirstNameも戻るカスタムフックを useInputフックとして外部に作成。



import React, {useState, useEffect} from 'react'
import useInput from '../hooks/useInput'

export default function Form() {
    // const [firstName, setFirstName] = useState('')
    // const [lastName, setLastName] = useState('')

    const [firstName, bindFirstName, resetFirstName] = useInput('')
    const [lastName, bindLastName, resetLastName] = useInput('')
    const handleSubmit = e => {
        e.preventDefault()
        alert(`こんにちは! ${firstName} ${lastName}`)
        resetFirstName()
        resetLastName()
    }

    useEffect(() => {
        console.log("moge");
        console.log( {...bindFirstName} );
        
    }, [])

  return (
    <div>
        <form onSubmit={handleSubmit}>
            <div>
                <label>First Name</label>
                <input 
                type='text'
                // value={firstName}
                // onChange = {e => setFirstName(e.target.value)} />
                {...bindFirstName} />
            </div>
            <div>
                <label>Last Name</label>
                <input type='text'
                // value={lastName}
                // onChange = {e => setLastName(e.target.value)} />
                {...bindLastName} />
            </div> 
            <button type='submit'>送信</button>
            <button type="button" onClick={()=>{resetFirstName();resetLastName()}}>リセット</button>
        </form>
    </div> 
  )
}
