import { useEffect, useState } from 'react'
import './App.css'



function App() {
  const [todoData, setTodoData] = useState("");
  const [editedData, setEditedData] = useState("");
  const [todoObj, setTodoObj] = useState({ id: "", data: "", isEdit: false, buttonText: "Edit" });
  let [todoArray, setTodoArray] = useState(() => {
    try {
      const storedTodos = localStorage.getItem("todo");
      return storedTodos ? JSON.parse(storedTodos) : [];
    } catch {
      return [];
    }
  });

  const addToToDo = () => {
    // Load existing todos from state or localStorage
    console.log("this is reponse form local host \n" + localStorage.getItem("todo"));
    if (todoData === "") return;
    let dummy = todoArray
    let dummyObj = {
      id: Date.now(),
      data: todoData,
      isEdit: false,
      buttonText: "Edit"
    };

    // Add new todo
    dummy.push(dummyObj);

    // Update state
    setTodoArray(dummy);

    // Save to localStorage (must stringify!)
    localStorage.setItem("todo", JSON.stringify(dummy));

    // Clear input
    setTodoData("");
    console.log(dummyObj);
  };

  const deleteElement = (id) => {
    const newArr = todoArray.filter(prev => prev.id !== id);
    setTodoArray(newArr);
    if (newArr.length)
      localStorage.setItem("todo", JSON.stringify(newArr));
    console.log(newArr);

  }

 const editTodo = (id) => {
  let cnt=0;
  todoArray.forEach(todo => {
    if (todo.isEdit) {
      cnt++;
    }
  });
  setTodoArray(prevArray => {
    const updatedArray = prevArray.map(todo => {
      if (todo.id === id) {
        if (!todo.isEdit) {
          // Enter edit mode
          if(cnt<1){
               setEditedData(todo.data);
               return { ...todo, isEdit: true, buttonText: "Save" };
          }else{
            alert("Finish the current edit before editing another item.");
          }
         
        } else {
          // Exit edit mode and save changes
          return { ...todo, isEdit: false, buttonText: "Edit", data: editedData };
        }
      }
      return todo;
    });

    // Save to localStorage
    localStorage.setItem("todo", JSON.stringify(updatedArray));
    return updatedArray;
  });
};
  return (
    <>
      <div className="flex justify-center items-center flex-col">
        <div className="w-[30vw] bg-red-300 flex items-center flex-col gap-3 border-2 border-black rounded-xl shadow-lg p-4">

          {/* Title */}
          <label className="font-bold text-black text-xl mb-2">To Do List</label>

          {/* Input + Add Button */}
          <div className="flex justify-center items-center flex-row gap-2">
            <input
              type="text"
              value={todoData}
              onChange={(e) => setTodoData(e.target.value)}
              className="border-2 border-black rounded-xl pl-2 text-blue-500 font-semibold 
                       transition duration-300 ease-in-out focus:border-blue-700 focus:scale-105"
            />
            <button
              className="border-2 border-black rounded-lg bg-green-400 font-bold px-3 py-1
                       hover:bg-green-600 active:bg-green-700 transition duration-300 ease-in-out"
              onClick={addToToDo}
            >
              Add
            </button>
          </div>

          {/* Todo Items */}
          <div className="flex justify-center items-center flex-col gap-2 mt-3 pt-7 max-h-[45vh] overflow-y-auto ">
            {todoArray.map((item) => (
              <div key={item.id} className="flex items-center gap-2">
                <input
                  type="text"
                  value={item.isEdit ? editedData : item.data}
                  className="rounded-xl pl-2 border-2 border-black 
                           transition duration-300 ease-in-out focus:border-pink-500"
                  onChange={(e) => setEditedData(e.target.value)}
                  disabled={!item.isEdit} // disable cursor when not editing
                />

                <button
                  className={`border-2 border-black rounded-lg px-3 py-1 transition duration-300 ease-in-out
                  ${item.isEdit
                      ? "bg-yellow-400 hover:bg-yellow-500 active:bg-yellow-600"
                      : "bg-pink-400 hover:bg-pink-600 active:bg-pink-700"}`}
                  onClick={() => editTodo(item.id)}
                >
                  {item.buttonText}
                </button>

                <button
                  className="border-2 border-black rounded-xl bg-red-400 px-3 py-1
                           hover:bg-red-600 active:bg-red-700 transition duration-300 ease-in-out"
                  onClick={() => deleteElement(item.id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default App
