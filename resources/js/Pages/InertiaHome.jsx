import { Link, Head } from '@inertiajs/react';
import { React, useState, useEffect, createContext } from 'react';
import ComponentC from './ComponentC';

// export const UserContext = createContext()

export default function InertiaHome() {

    // const [user, setUser] = ({ name:'tanaka', age:'54'})

  return (
    <div>
        {/* <UserContext.Provider value={user}>
            <ComponentC />
        </UserContext.Provider> */}
        
    </div>
  )
}








function useEffectAndFetch() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        const response = await fetch('https://api.randomuser.me/')
        const data = await response.json()
        const [item] = data.results

        setUser(item)
        setLoading(false)
    }

    useEffect(() => {
        fetchData()
    }, [])
  return (
    <div>
        {/* { (user !== null && user !== undefined) ? user.name.last  : "" } */}
        {loading ? <h1>loading...</h1> : <h1>{user.name.first} {user.name.last}</h1>}
    </div>
  )
}


function FetchWithId() {

    const [post, setPost] = useState(null)
    const [id, setId] = useState(1)
    const [loading, setLoading] = useState(true)

    const fetchData = async () => {
        setLoading(true)
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
        const item = await response.json()
        setPost(item)
        setLoading(false)
    }

    useEffect ( ()=> {
        fetchData()
    }, [id])
  return (
    <div>
        <input 
            type='text'
            value={id}
            onChange={ (e) => setId(e.target.value) }
        />
        { loading ? 'loading...' : <h1>{post.title}</h1>}
    </div>
  )
}




function inertiaHome() {
    console.log("mouseMoveEffectが呼ばれました");
    const [x, setX] = useState(0);
    const [y, setY] = useState(0);

    const getMousePosition = e => {
        setX(e.clientX);
        setY(e.clientY);
    }

    useEffect(() => {
        console.log("useEffectが呼ばれました");
        window.addEventListener('mousemove', getMousePosition);
        return () => {
            window.removeEventListener('mousemove', getMousePosition);
        }
    },[])

    return (
        <div>
            <ul>
                <li>x座標: {x}</li>
                <li>y座標: {y}</li>
            </ul>
        </div>
    )
}


function useEffectExample() {
    const [count, setCount] = useState(0);
    const [name, setName] = useState('')

    useEffect(() => {
        document.title = 'クリック数： ${count}回';
        console.log('render');
    }, [count])
  return (
    <div>
        <p>クリック数： {count}回</p>
        <p>名前： {name}</p>
        <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
        />
        <button onClick={ () => setCount(count+1)} >カウント</button>
    </div>
  )
}





function stateWithArray() {

    const [items, setItems] = useState([]);

    const addItem = () => {
            setItems([...items, {id: items.length, value: Math.floor(Math.random() * 11)}])
        }

  return (
    <div>
        <button onClick={addItem} >追加</button>
        <ul>
            {
                items.map(item => (
                    <li key={item.id}>
                        {item.value}
                    </li>
                ))
            }
        </ul>
    </div>
  )
}















function stateOfObject() {

    const [name, setName] = useState({ firstName: '', lastName: ''})

  return (
    <div>
        <div>
            <p>First Name: - {name.firstName}</p>
            <p>Last Name: - {name.lastName}</p>
        </div>
        <form>
            <input 
                type="text"
                value={name.firstName}
                onChange={e =>setName({ ...name, firstName : e.target.value })}
            />
            <input 
                type="text"
                value={name.lastName}
                onChange={e =>setName({ ...name, lastName : e.target.value })}
            />
            <div>
                <p>{JSON.stringify(name)}</p>
            </div>
        </form>

    </div>
  )
}





function hoge() {
    
    const [count, setCount] = useState(0);

    const incrementCount = () => {
        setCount(count + 1);
    }

    const incrementCountTen = () => {
        for(let i = 0; i < 10; i++) {
            setCount(prev => prev + 1); // ←このcount, 実は全てこの関数を呼ぶ前のcountが呼ばれている・・
        }
    }

    return(
    <div>
        <h1>{count}</h1>
        <button onClick={incrementCount}>カウント +</button>
        <button onClick={incrementCountTen}>カウント +10</button>
    </div>
    );
}


