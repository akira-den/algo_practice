// 練習　
// CustomHookコンポーネントのパーツ
// count - 3 などとボタン上とドキュメントタイトルにカウント数を表示するボタンを用意。
// そのドキュメントタイトルに表示する部分を　Custom Hook（useDocumentTitle.js）として分離させなさい。
//

import React, {useState, useEffect} from 'react'
import useDocumentTitle from '../hooks/useDocumentTitle'

export default function DocTitleUpdateTwo() {
  const [count, setCount] = useState(0)

  useDocumentTitle(count)

  return (
    <div>
        <h1>Custom Hook</h1>
        <button onClick={()=> setCount(count + 1)}>count - {count}</button>
    </div>
  )
}
