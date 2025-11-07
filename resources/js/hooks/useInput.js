import {useState} from 'react'

const initialValue = ''

export default function useInput() {
    const [value, setValue] = useState(initialValue)
    const reset = () => {
        setValue(initialValue)
    }
    const bind = {
        value,
        onChange: e => {
            setValue(e.target.value )
        }
    }
  return [value, bind, reset]
}
