// 練習　
// 要：DocTitleUpdateOne, DocTitleUpdateTwoコンポーネント, useDocumentTitleフック
// DocTitleUpdateOne, DocTitleUpdateTwoコンポーネント上に　「count-3」の様にボタン上とドキュメントタイトルにカウント数を表示するボタンを用意。
// そのドキュメントタイトルにカウンターを表示する機能を　Custom Hook（useDocumentTitle.js）として分離させなさい。
// 

import React from 'react'
import DocTitleUpdateOne from '../Pages/DocTitleUpdateOne'
import DocTitleUpdateTwo from '../Pages/DocTitleUpdateTwo'

export default function CustomHook() {
  return (
    <div>
        <DocTitleUpdateOne />
        <DocTitleUpdateTwo />
    </div>
  )
}
