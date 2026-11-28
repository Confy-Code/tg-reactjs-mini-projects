import TodoItem from './TodoItem'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCirclePlus } from '@fortawesome/free-solid-svg-icons'

import { useState } from 'react'

export default function Hero() {
    const [todoItems, setTodoItems] = useState(
        [{id: 0, todo: ' ', checked: false}]
    )

    function getFormData(formData: FormData){
        const todo = formData.get("todo")
        if(typeof todo == "string"){
            setTodoItems((prevData) => (
                [
                    ...prevData, 
                    {id: Date.now(), todo: todo, checked: false}
                ]
            ))
            console.log(todoItems)
        }
    }

    function deleteEntry(id: number) {
        setTodoItems(prevData => (
            prevData.filter(todo => todo.id != id)
        ))
    }

    function checkEntry(id: number) {
        setTodoItems((prevData) => (prevData.map(
            todo => (todo.id == id ? {...todo, checked: !todo.checked}: todo)
        )))
        console.log(todoItems)
    }

    let todoItemElements = todoItems.map((todo) => (
        <TodoItem key={todo.id} todoItem={todo} deleteEntry={deleteEntry} checkEntry={checkEntry}/>   
    ))

    return (
        <main>
            <form action={getFormData} className="flex flex-row items-center justify-center mt-8 sticky top-30 z-10 bg-white">
                <input type="text" name="todo" placeholder="Add todo..." 
                className="w-1/2 border-3 border-[#eaeaea] shadow-lg rounded-4xl pl-4 py-3 outline-none" />
                
                <button>
                    <FontAwesomeIcon icon={faCirclePlus} style={{ color: 'rgb(0, 144, 133)', fontSize: '24px' }} 
                    className="-mt-0.5 -ml-15 hover:cursor-pointer hover:opacity-90" />
                </button>
            </form>

            {todoItemElements}
        </main>
        
    )
}