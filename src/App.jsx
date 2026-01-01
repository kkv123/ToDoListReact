import { useEffect, useState } from 'react'
import './App.css'



function App() {
  const [todoData, setTodoData] = useState("");
  const [editedData, setEditedData] = useState("");
  const [todoObj, setTodoObj] = useState({ id: "", data: "", isEdit: false });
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
      isEdit: false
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
    console.log(id)
    console.log(todoArray);
    const newArr = todoArray.filter(prev => prev.id !== id);
    setTodoArray(newArr);
    if (newArr.length)
      localStorage.setItem("todo", newArr)
    console.log(newArr);

  }

  const editTodo = (id) => {
    for (let i = 0; i < todoArray.length; i++) {
      if (id === todoArray[i].id) {
        todoArray[i].id
      }
    }

  }


  return (
    <>
      <div className='flex   justify-center items-center flex-col   '>
        <div className='w-[30vw] h-[40vh] bg-red-300 flex items-center flex-col gap-1 border-2 border-black rounded-xl'>
          <label> To Do List</label>
          <div className='flex justify-center items-center flex-row gap-1'>
            <input type="text"
              value={todoData}
              onChange={(e) => {
                setTodoData(e.target.value)
              }}
              className='border-2 border-black rounded-xl pl-2 text-blue-500 font-semibold'
            />
            <button

              className='border-2 border-red-500 rounded-lg'
              onClick={addToToDo}
            >
              Add</button>
          </div>
          <div className='flex justify-center items-center flex-col gap-2'>
            {
              todoArray.map((item, i) => (
                <div key={item.id}>
                  <input
                    type="text"
                    value={item.isEdit ? editTodo : item.data}
                    className='rounded-xl pl-2 mr-2 border-2 border-black'
                    onChange={(e) => {
                      setEditedData(e.target.value)
                    }
                    }
                  />

                  <button
                    className='border-2 border-black rounded-xl mr-2 -ml-9 bg-green-400'
                    onClick={() => editTodo(item.id)}
                  >

                    Edit
                  </button>

                  <button className='border-2 border-black rounded-xl bg-green-400 '

                    onClick={() => deleteElement(item.id)}>Delete
                  </button>
                </div>

              ))
            }
          </div>



        </div>

      </div>

    </>
  )
}

export default App
