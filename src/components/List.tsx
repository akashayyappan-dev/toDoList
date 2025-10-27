import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPen , faTrash } from '@fortawesome/free-solid-svg-icons'
import './List.css'
import type React from 'react'
interface listProp{
    text:string
}
const List : React.FC<listProp>=({text})=>{
    return (
    <div className='ListRow'>
        <p className='task'>{text}</p>
        <div className="icons">
            <button className='edit'><FontAwesomeIcon icon={faPen}/></button>   
        </div>
    </div>
    );
}

export default List;