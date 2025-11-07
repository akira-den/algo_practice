//練習　inputタグを２つ作り　ページを読み込むと2つ目にフォーカスがあたるようにしなさい

import React, { useEffect, useRef } from 'react'

export default function FocusInput() {
    const inputRef1 = useRef(null);
    const inputRef2 = useRef(null);

    useEffect(()=> {
        inputRef1.current.focus()
    }, [])
  return (
    <div>
        <input type="text" ref={inputRef1} /><br />
        <input type="text" ref={inputRef2} />
    </div>
  )
}



