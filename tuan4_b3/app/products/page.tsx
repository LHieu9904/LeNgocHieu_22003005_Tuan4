import { products } from "../../data/products";
import AddToCartButton from "../../components/AddToCartButton";

export default function ProductsPage() {

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        flexDirection: "column"
      }}
    >
      <h1>Product List</h1>

      <div
        style={{
          display: "flex",
          gap: "30px"
        }}
      >
        {products.map((product: any) => (
          <div
            key={product.id}
            style={{
              border: "1px solid gray",
              padding: "20px",
              textAlign: "center",
              width: "200px"
            }}
          >
            <img
              src={product.image}
              width="150"
              height="150"
            />

            <h3>{product.name}</h3>

            <p>Price: ${product.price}</p>

            <AddToCartButton name={product.name} />

          </div>
        ))}
      </div>

    </div>
  );
}