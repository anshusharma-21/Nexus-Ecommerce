export const fetchProducts = async () => {
  const response = await fetch('https://dummyjson.com/products?limit=100');
  
  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }
  
  const data = await response.json();
  
  return data.products.map((item) => ({
    id: item.id,
    name: item.title,
    price: Math.round(item.price * 80),
    category: item.category,
    image: item.thumbnail,
    rating: item.rating,
    description: item.description,
    brand: item.brand || 'Generic',
    discount: item.discountPercentage
  }));
};

