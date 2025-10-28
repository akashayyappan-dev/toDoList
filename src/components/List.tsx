import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {  faTrash } from '@fortawesome/free-solid-svg-icons'
import './List.css'
import type React from 'react'
interface listProp{
    text:string
    callRemove: (i:number) => void;
    index:number
}
const List : React.FC<listProp>=({text,callRemove,index})=>{
    return (
    <div className='ListRow'>
        <p className='task'>{text}</p>
        <div className="icons">
            <button className='edit' onClick={()=>{callRemove(index)}}><FontAwesomeIcon icon={faTrash}/></button>   
        </div>
    </div>
    );
}

export default List;