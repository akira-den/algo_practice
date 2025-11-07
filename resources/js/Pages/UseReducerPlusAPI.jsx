import React, {useReducer, useEffect} from 'react'
import axios from 'axios'

const initialState = {
    loading: true,
    error: '',
    post: {}
}

const reducer = (state, action) => {
    switch (action.type) {
        case "FETCH_SUCCESS":
            return {
                loading:false,
                error: '',
                post: action.payload
            }
            case "FETCH_ERROR":
                return {
                    loading: false,
                    error: 'データの取得に失敗しました',
                    post: {}
                }
            default:
                return state
    }
}

export default function UseReducerPlusAPI() {
    const [state, dispatch] = useReducer (reducer, initialState)

    useEffect ( () => {
        // axios
        // .get('https://jsonplaceholder.typicode.com/posts/1')
        // .then(res => {
        //     dispatch({type: 'FETCH_SUCCESS', payload: res.data})
        // })
        // .catch(err => {
        //     dispatch({type: 'FETCH_ERROR'})
        // })

        fetch('http://worldtimeapi.org/api/ip')
            .then(response => response.json())
            .then(data => {
                const datetime = data.datetime;
                console.log(`APIから取得した現在の時刻: ${datetime}`);
                const year = datetime.slice(0,4)
                const month = datetime.slice(5,7)
                const day = datetime.slice(8,10)

                dispatch({type: 'FETCH_SUCCESS', payload: year + "/" + month + "/" + day});
            })
            .catch(error => {
                console.error('時刻の取得に失敗しました:', error);
            });
    }, [])

  return (
    <div>
        <h3>{state.loading ? 'Loading...' : state.post}</h3>
        <h3>{state.error ? state.error : null}</h3>
    </div>
  )
}




// import React, { useReducer, useEffect } from 'react'
// import axios from 'axios'

// const initialState = {
//     loading: true,
//     error : '',
//     post: {}
// }

// const reducer = (state, action) => {
//     switch (action.type) {
//         case 'FETCH_SUCCESS':
//             return {
//                 loading: false,
//                 post: action.payload,
//                 error: ''
//             }
//         case 'FETCH_ERROR':
//             return {
//                 loading: false,
//                 post: {},
//                 error: 'データの取得に失敗しました。'
//             }
//         default:
//             return state
//     }
// }


// export default function UseReducerPlusAPI() {
//     const [state, dispatch] = useReducer(reducer, initialState)

//     useEffect (()=> {
//         axios
//         .get('https://jsonplaceholder.typicode.com/posts/1')
//         .then(res => {
//             dispatch({type: 'FETCH_SUCCESS', payload: res.data})
//         })
//         .catch(err => {
//             dispatch({type: 'FETCH_ERROR'})
//         })
//     })
//   return (
//     <div>
//         <h1>{state.loading ? 'Loading...': state.post.title}</h1>
//         <h2>{state.error ? state.error : null}</h2>
//     </div>
//   )
// }
