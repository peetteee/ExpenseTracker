function Expense({ data, onDelete }) {
    return (
        <div className="border rounded p-2 d-flex justify-content-between mb-2">
            <div>
                <strong>{data.name}</strong>
                <div>{data.amount} CZK</div>
            </div>
            <button className="btn btn-danger" onClick={() => onDelete(data.id)}>
                ✕
            </button>
        </div>
    );
}

export default Expense;
