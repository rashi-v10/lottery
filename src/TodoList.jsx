import { useState } from "react"
import { v4 as uuidv4 } from 'uuid';
export default function TodoList(){
    let [todos,setTodos]=useState([{task:"Sample-Task",id:uuidv4(),isDOne:false}]);
    let [newTodo,setnewTodo]=useState("");

    let addNewTask=() =>{
        //console.log("we have to add new task in todo");
        //setTodos([...todos,{task:newTodo,id:uuidv4()}]);
        //setnewTodo("");
        setTodos((prevTodo)=>{
            setnewTodo("");
            return [...todos,{task:newTodo,id:uuidv4(),isDone:false}];

        })
    }
    let updateTodoValue=(event) =>{
        //console.log(event.target.value);
        setnewTodo(event.target.value);

    }

    let deleteTodo=(id) =>{
        //console.log(id);
        setTodos( (prevTodos)=>todos.filter((prevTodos)=>prevTodos.id != id));
        console.log(copy);
    }


    let upperCaseAll = () =>{
        setTodos((prevTodos) =>(
            prevTodos.map((todo)=>{
            return{
                ...todo,
                task:todo.task.toUpperCase(),
            };
        })
        //console.log(newArr);
    ));
    }

    let UpperCaseOne =(id) =>{
        //console.log("one")
        setTodos((prevTodos) =>
        prevTodos.map((todo)=>{
                if(todo.id == id){
                    return{
                        ...todo,
                        task:todo.task.toUpperCase(),
                    };
                }else{
                    return todo;
                }
        })
        //console.log(newArr);
    
    )};

    let markAsDone =(id) =>{
        //console.log("one")
        setTodos((prevTodos) =>
        prevTodos.map((todo)=>{
                if(todo.id == id){
                    return{
                        ...todo,
                        isDone:true,
                    };
                }else{
                    return todo;
                }
        })
        //console.log(newArr);
    
    )};



    let markAllAsDone = () =>{
        setTodos((prevTodos) =>(
            prevTodos.map((todo)=>{
            return{
                ...todo,
                isDone:true,
            };
        })
    ));
    }

    return (
        <div>
            <input placeholder="add a text" 
            value={newTodo}
            onChange={updateTodoValue}>

            </input>
            <br />
            <button onClick={addNewTask}>add task</button>
            <br></br>
            <br></br>
            <br></br>

             <hr />
            <h4>tasks to do</h4>
            <ul>
                {
                    todos.map((todo) =>(
                        <li key={todo.id}>
                            <span style={todo.isDone ?{textDecorationLine:"line-through"} : {}}>
                                {todo.task}
                            </span>
                            &nbsp; &nbsp; &nbsp;
                            <button onClick ={()=>deleteTodo(todo.id)}>delete</button>
                            <button onClick ={()=>UpperCaseOne(todo.id)}>UPPERCASE ONE</button>
                            <button onClick ={()=>markAsDone(todo.id)}>markASdone</button>
                        </li>
                    ))
                }
            </ul>
            <br />
            <button onClick ={upperCaseAll}>UPPERCASE ALL</button>
            <button onClick ={markAllAsDone}>markALLASSdone</button>
        </div>
    )
}