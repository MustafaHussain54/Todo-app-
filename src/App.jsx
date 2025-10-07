import AddTodo from "./components/AddTodo";
import AppName from "./components/AppName";
// import TodoItems from "./components/TodoItem";

import "./Appp.css";
import TodoItems from "./components/TodoItems";
import { useState } from "react";
import WelcomeMessage from "./components/WelcomeMessage";

function App() {
  // const initializetodoItems = [
  //   // {
  //   //   name: "Buy Milk",
  //   //   dueDate: "4/10/2023",
  //   // },
  //   // {
  //   //   name: "go to College",
  //   //   dueDate: "4/10/2023",
  //   // },
  //   // {
  //   //   name: "Learn react",
  //   //   dueDate: "in a month",
  //   // },
  //   // {
  //   //   name: "hello ",
  //   //   dueDate: "world",
  //   // },
  // ];
  const [todoItems, setTodoItems] = useState([]);
  //completed on 06/10/2025
  const handleNewItem = (itemName, itemDueDate) => {
    const newTodoItems = [
      ...todoItems,
      { name: itemName, dueDate: itemDueDate },
    ];
    setTodoItems(newTodoItems);
  };

  const handleDleteItem = (itemName) => {
    const newTodoItems = todoItems.filter((item) => item.name !== itemName);
    setTodoItems(newTodoItems);
  };

  return (
    <center className="todo -container">
      <AppName />
      <AddTodo onNewItem={handleNewItem} />
      {todoItems.length === 0 && <WelcomeMessage></WelcomeMessage>}
      <TodoItems
        todoItems={todoItems}
        onDeleteClick={handleDleteItem}
      ></TodoItems>
    </center>
  );
}

export default App;
