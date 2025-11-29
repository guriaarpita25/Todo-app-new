function TodoTaskDiv({ todo, setOpen, setEditingTodo,onDelete }) {
  return (
    <>
      <div className="mt-[20px] w-[50%] mx-auto px-4 py-2 min-h-[100px] bg-green-300 
         text-left flex justify-between items-center">
        <div>
          <p><span className="font-semibold mb-3">TaskName:</span> {todo.taskName}</p>
          <p><span className="font-semibold mb-3">Due Date:</span> {todo.dueDate}</p>
          <p><span className="font-semibold mb-3">Status:</span> {todo.status}</p>
        
          <button onClick={() => { setOpen(true); setEditingTodo(todo); }} className="
          bg-orange-600 text-white  rounded-sm cursor-pointer mt-3 px-3 py-1">Edit</button>
          <button  className=" bg-orange-600 text-white rounded-sm
          cursor-pointer ml-[10px] mt-3 px-3 py-1" onClick={() => onDelete(todo.id)}>Delete</button>
        </div>
      </div>
    </>
  )
}

export default TodoTaskDiv;