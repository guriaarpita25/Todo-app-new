import { useState, useEffect } from "react";
import Modal from "./Modal";
import TodoTaskDiv from "./TodoTaskDiv"


function Home() {
    const [todos, setTodos] = useState([]);
    const [show, setShow] = useState(false);
    const [open, setOpen] = useState(false);
    const [editingTodo, setEditingTodo] = useState(null);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    useEffect(() => {
        console.log(todos);
    }, [todos]);

    const handleDelete = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };
    return (
        <>
            <Modal isOpen={open} onClose={() => {setOpen(false); setEditingTodo(null);}} 
            setTodos={setTodos} editingTodo={editingTodo} />
            <div className="min-w-screen min-h-screen flex flex-col items-center">
                <h1 className="w-fit mx-auto text-3xl text-black mt-[20px] font-bold font-serif"> To Do List</h1>
                <button onClick={() =>{ setOpen(true);setEditingTodo(null);}} className="mt-[20px] bg-purple-600 text-white 
                px-[14px] py-[12px] rounded-sm">Add Todo </button>
                <Modal handleClose={handleClose} show={show} setTodos={setTodos} />
                {
                    todos.map((todo, i) => (
                        <TodoTaskDiv todo={todo} key={i} setOpen={setOpen}
            setEditingTodo={setEditingTodo} onDelete={handleDelete}/>
                    ))
                }
            </div>
        </>
    )
}
export default Home