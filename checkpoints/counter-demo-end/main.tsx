import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';
function App(){const [count,setCount]=useState(0);return <main><p>ADLC01 / DEMO SLOT 1 END</p><h1>Bộ đếm có giới hạn</h1><output aria-live="polite">{count}</output><div><button disabled={count>=10} onClick={()=>setCount(v=>Math.min(v+1,10))}>Tăng 1</button><button onClick={()=>setCount(0)}>Đặt lại</button></div><p>Kiểm 0→1, giới hạn 10, click tiếp không tăng, reset về 0; đọc diff rồi log.</p></main>}
createRoot(document.getElementById('root')!).render(<App/>);
