import List from './List'
import './ToDo.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus } from '@fortawesome/free-solid-svg-icons'
import { useState } from 'react'
const ToDo = () => {
    const removeElement=(index:number) : void =>{
        const newArr=task.filter((_,i)=>i!=index);
        setTask([...newArr]);
    }
    const [data,setData]=useState("");
    const [task,setTask]=useState<string[]>([]);
    const handleClick=() : void=>{
        if(data.length==0){
            alert("Please Enter Any Task");
            return;
        }
        setTask([...task,data]);
        setData("");
    }
    const handleInputChange=(text:string) : void=>{
        setData(text);
    }
  return (
    <div className='holder'>
        <h3 style={{textAlign:'center',margin:'4px 0'}}>Todo List</h3>
        <div className="input-wrapper">
            <input value={data} type="text" onChange={(e)=>handleInputChange(e.target.value)}/>
            <button className='btnSearch' onClick={()=>{handleClick()}}><FontAwesomeIcon icon={faPlus}/></button>
        </div>
        <div className="list-holder">
            {task.map((ele,i)=>(<List text={ele} callRemove={removeElement} index={i}/>))}
        </div>
    </div>
  )
}

export default ToDo