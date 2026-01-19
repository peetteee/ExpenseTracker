function Total({ items }) {
    const total = items.reduce((sum, e) => sum + Number(e.amount), 0);

    return items.length ? (
        <h4 className="mt-3">Total: {total} CZK</h4>
    ) : null;
}

export default Total;
