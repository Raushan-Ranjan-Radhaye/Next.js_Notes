import React from 'react'

async function ProductList() {
  let data = await fetch("https://jsonplaceholder.typicode.com/posts")
  data = await data.json();
  return data
}

export default async function Page() {
  let products = await ProductList();
  console.log(products);
  return (
    <div>
      <h1>Product List</h1>
      {products && products.length > 0 ? (
        products.map((product) => (
          <div key={product.id}>
            <h2>{product.title}</h2>
            <p>{product.body}</p>
          </div>
        ))
      ) : (
        <p>Loading products...</p>
      )}
    </div>
  )
}
