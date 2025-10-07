import TodoItem from "./TodoItem";
const TodoItems = ({ todoItems, onDeleteClick }) => {
  return (
    <>
      <div className="item-container">
        {todoItems.map((items) => (
          <TodoItem
          key ={items.name}
            todoDate={items.dueDate}
            todoName={items.name}
            onDeleteClick={onDeleteClick}
          ></TodoItem>
        ))}
      </div>
    </>
  );
};
export default TodoItems;
