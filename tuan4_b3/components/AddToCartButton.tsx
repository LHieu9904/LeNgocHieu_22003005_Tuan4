"use client";

export default function AddToCartButton({ name }: any) {

  const handleClick = () => {
    alert(name + " added to cart!");
  };

  return (
    <button
      onClick={handleClick}
      style={{
        backgroundColor: "blue",
        color: "white",
        border: "none",
        padding: "8px 15px",
        cursor: "pointer"
      }}
    >
      Add to cart
    </button>
  );
}