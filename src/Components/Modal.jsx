import { useState,useEffect } from "react";

const Modal = ({ isOpen, onClose, setTodos, editingTodo }) => {
    const [taskName, setTaskName] = useState("");
    const [dueDate, setDueDate] = useState(new Date().toISOString().split("T")[0]);
    const [status, setStatus] = useState("Pending");

    useEffect(() => {
        if (editingTodo) {
            setTaskName(editingTodo.taskName);
            setDueDate(editingTodo.dueDate);
            setStatus(editingTodo.status);
        } else {
            // reset for new task
            setTaskName("");
            setDueDate(new Date().toISOString().split("T")[0]);
            setStatus("Pending");
        }
    }, [editingTodo]);



    const onSubmit = () => {
        if (taskName && dueDate && status) {
            if (editingTodo) {
                // Update existing todo
                setTodos((curr) =>
                    curr.map((t) =>
                        t === editingTodo
                            ? { ...t, taskName, dueDate, status }
                            : t
                    )
                );
            } else {
                // Add new todo
                setTodos((curr) => [
                    ...curr,
                    { taskName, dueDate, status },
                ]);
            }
            onClose();
        }
    };

    if (!isOpen) return null;


    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            {/* Modal box */}
            <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6 relative animate-fadeIn">
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
                >
                    X
                </button>

                {/* Title */}
                <h2 className="text-xl font-semibold mb-4 border-b pb-2">
                    Add new task
                </h2>

                {/* Content */}
                <div>
                    <label>Task Name:</label>
                    <input
                        type="text"
                        value={taskName}
                        onChange={(e) => setTaskName(e.target.value)}
                        placeholder="Eat food"
                        className="border border-black mx-3 pl-3 h-[30px]"
                    />
                </div>
                <div className="mt-[20px]">
                    <label>Due Date:</label>
                    <input
                        type="date"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                        className="border border-black mx-4 pl-3 h-[30px]"
                    />
                </div>
                <div className="mt-[20px]">
                    <label>Status: </label>
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="border border-black mx-5 pl-3 h-[30px]"
                    >
                        <option value="Pending">Pending</option>
                        <option value="Completed">Completed</option>
                    </select>
                </div>
                <div className="w-full mt-[15px] flex flex-row items-center justify-center gap-x-4">
                    <button onClick={onClose} className=" rounded-sm bg-red-400 flex flex-row flex-nowrap 
                    items-center justify-center px-3 py-1">close</button>
                    <button onClick={() => {
                        onClose();
                        onSubmit();
                    }}
                        className="bg-blue-400 flex flex-row flex-nowrap items-center justify-center px-3
                        py-1 rounded-sm">
                            {editingTodo ? "Update Todo" : "Save Todo"}</button>
                </div>
            </div>
        </div>

    );
};

export default Modal;