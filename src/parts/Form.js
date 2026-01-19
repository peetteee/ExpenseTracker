function Form({ onAdd }) {
    const submit = (e) => {
        e.preventDefault();
        onAdd({
            name: e.target.name.value,
            amount: e.target.amount.value
        });
        e.target.reset();
    };

    return (
        <form onSubmit={submit} className="d-flex gap-2 my-3">
            <input name="name" className="form-control" placeholder="Name" required />
            <input name="amount" type="number" className="form-control" placeholder="Amount" required />
            <button className="btn btn-success">Add</button>
        </form>
    );
}

export default Form;
