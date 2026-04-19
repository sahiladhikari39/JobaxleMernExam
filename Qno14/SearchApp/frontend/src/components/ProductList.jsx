function ProductList({ products }) {
  return (
    <div>
      {products.map((p) => (
        <div key={p._id} style={{ margin: "10px 0" }}>
          <b>{p.name}</b> | {p.category} | ${p.price}
        </div>
      ))}
    </div>
  );
}

export default ProductList;