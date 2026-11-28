import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrash } from '@fortawesome/free-solid-svg-icons'

type TodoItemProps = {
    todoItem: {id: number, todo: string, checked: boolean}
    deleteEntry: (id: number) => void
    checkEntry: (id: number) => void
}

export default function TodoItem({ todoItem, deleteEntry, checkEntry }: TodoItemProps) {
    let isTodoAdded: boolean = todoItem.todo !== ' ' ;
    
    return (
        isTodoAdded ? (
            <main className="flex flex-col w-1/2 mx-auto mt-12 mb-8">
                <div onClick={() => checkEntry(todoItem.id)} className="flex items-center hover:cursor-pointer hover:bg-[#ececec] p-1 rounded-md">
                    <div className="flex gap-4">
                        <input type="checkbox" id={todoItem.todo} value={todoItem.todo} checked={todoItem.checked} onChange={() => checkEntry(todoItem.id)}  />
                        <label className={`${todoItem.checked ? "line-through" : ""} flex`}>{todoItem.todo}</label>
                    </div>
                    <div
                    onClick={() => deleteEntry(todoItem.id)} 
                    className="flex bg-[#e8f4f0] rounded-3xl p-1.5 ml-auto hover:cursor-pointer hover:bg-[#94f3d3] ">
                        <FontAwesomeIcon icon={faTrash} style={{color: 'rgb(254, 37, 0)'}}/>
                    </div>
                </div> 
            </main>
        ): null
    )
}