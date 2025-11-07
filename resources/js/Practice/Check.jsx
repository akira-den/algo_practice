//練習　
// ボタンを２つ（カウント１、カウント2）作成して押すとそれぞれの値が上昇。
// 「カウント１：　偶数」のように　カウント１の値を常に表示。
// isEven関数の内部に不可（20億回ループ）を与えると　どちらのボタンを押しても遅延が発生する。
// この遅延を　ボタン１を押した時のみ（カウント1が変更された時のみ）に useMemoを使って限定しなさい。

import React, {useState, useMemo} from 'react'

export default function Check() {
    const [countOne, setCountOne] = useState(0)
    const [countTwo, setCountTwo] = useState(0)

    const incrementOne = () => {
        setCountOne(countOne + 1)
    }
    const incrementTwo = () => {
        setCountTwo(countTwo + 1)
    }
    const isEven = useMemo(() => { 
        let i = 0
        while ( i < 2000000000 ) i++
        return countOne % 2 === 0
    }, [countOne])

  return (
    <div>
        <h2>カウント1： {isEven ?'偶数':'奇数'}</h2>
        <button onClick={incrementOne}>カウント1 - {countOne}</button>  
        <button onClick={incrementTwo}>カウント2 - {countTwo}</button>  

    </div>
  )
}
