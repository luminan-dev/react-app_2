export function TodoList() {
    const todos = [
        {id: 1, text: "Dars qilish"},
        {id: 2, text: "Kod yozish"},
        {id: 3, text: "Mashq qilish"}
    ];

    return(
        <ul>
            {todos.map(todo =>(
                <li key={todo.id}>{todo.text}</li>
            ))};
        </ul>
    )
}