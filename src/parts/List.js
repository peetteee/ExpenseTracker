import Expense from "./Expense";

function List({ items, onDelete }) {
    return (
        <div>
            {items.map(item => (
                <Expense key={item.id} data={item} onDelete={onDelete} />
            ))}
        </div>
    );
}

export default List;
