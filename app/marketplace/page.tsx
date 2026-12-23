"use client";
import React, { useState, useEffect } from 'react';
import { useCart } from '../src/context/cartcontext';

const starterProducts =  [
    { id: 1, name: 'Broken Rice ', price: 1800, unit: '50kg Bag', category: 'Staples', image: '/images/Broken Rice.jpeg' },
    { id: 2, name: 'Local Onions ', price: 850, unit: 'Sack', category: 'Vegetables', image: '/images/local onine.jpeg' },
    { id: 3, name: 'Fresh Tomatoes', price: 250, unit: 'Basket', category: 'Vegetables', image: '/images/Fresh Tomatoes.jpeg' },
    { id: 4, name: 'Raw Groundnuts', price: 450, unit: 'Sack', category: 'Nuts & Seeds', image: '/images/WhaRaw Groundnuts.jpeg' },
    { id: 5, name: 'Cassava', price: 75, unit: 'Heap', category: 'Roots', image: '/images/Cassava.jpeg' },
    { id: 6, name: 'Garden Eggs ', price: 120, unit: 'Basket', category: 'Vegetables', image: '/images/Garden Eggs.jpeg' },
    { id: 7, name: 'Green Peppers', price: 300, unit: 'Small Sack', category: 'Vegetables', image: '/images/Green pappers.jpeg' },
    { id: 8, name: 'Findi', price: 650, unit: 'Small Bag', category: 'Staples', image: '/images/findi.jpeg' },
    { id: 9, name: 'Cabbage', price: 150, unit: 'Head', category: 'Vegetables', image: '/images/Cabbage.jpeg' },
    { id: 10, name: 'Lettuce', price: 50, unit: 'Head', category: 'Vegetables', image: '/images/Lettuce.jpeg' },
    { id: 11, name: 'Sweet Potatoes', price: 100, unit: 'Heap', category: 'Roots', image: '/images/Sweet Potatoes.jpeg' },
    { id: 12, name: 'Fresh Carrots', price: 80, unit: 'Bunch', category: 'Vegetables', image: '/images/Fresh Carrotc.jpeg' },
    { id: 13, name: 'Okra', price: 120, unit: 'Basket', category: 'Vegetables', image: '/images/okra.jpeg' },
    { id: 16, name: 'Beans', price: 600, unit: 'Bag', category: 'Staples', image: '/images/beans.jpeg' },
    { id: 17, name: 'Millet', price: 700, unit: 'Bag', category: 'Staples', image: '/images/Millet.jpeg' },
    { id: 19, name: 'Yam', price: 120, unit: 'Heap', category: 'Roots', image: '/images/yam.jpeg' },
    { id: 20, name: 'Ginger', price: 200, unit: 'Small Bag', category: 'Roots', image: '/images/Ginger.jpeg' },
  ];



export default function Marketplace() {
  const { cart, addToCart, removeFromCart } = useCart();
  const [products, setProducts] = useState<any[]>(starterProducts);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Add Produce Form State
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newUnit, setNewUnit] = useState('');
  const [newCategory, setNewCategory] = useState('Vegetables');

  // Checkout Customer State
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [ordering, setOrdering] = useState(false);

  // Load products from MySQL on page load
  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      if (res.ok) {
        const data = await res.json();
        // if (data.length > 0) setProducts(data);
        if (data.length > 0) setProducts([...data, ...starterProducts]);
      }
    } catch (err) {
      console.error('Error loading products:', err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Save new produce to MySQL
  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: newName,
        price: Number(newPrice),
        unit: newUnit,
        category: newCategory,
        image: '/images/Fresh Tomatoes.jpeg',
      }),
    });

    if (res.ok) {
      setNewName('');
      setNewPrice('');
      setNewUnit('');
      setShowAddForm(false);
      fetchProducts();
    } else {
      alert('Failed to save product to MySQL');
    }
  };

  // Save order to MySQL
  const handlePlaceOrder = async () => {
    setOrdering(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          phone,
          total: cartTotal,
          items: cart,
        }),
      });

      if (res.ok) {
        alert(`Order saved to MySQL! Total: D${cartTotal}`);
        setCustomerName('');
        setPhone('');
        setIsCartOpen(false);
      } else {
        alert('Could not save order to database.');
      }
    } finally {
      setOrdering(false);
    }
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const cartTotal = cart.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0);

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-16 px-4 max-w-7xl mx-auto relative">
      {/* Top Controls */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
        <h1 className="text-3xl font-bold text-slate-900 self-start md:self-center">Marketplace</h1>

        <div className="flex flex-wrap w-full md:w-auto gap-3">
          <input
            type="text"
            placeholder="Search produce..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-slate-200 bg-white rounded-lg px-4 py-2 text-sm focus:outline-emerald-500 w-full sm:w-56"
          />

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border border-slate-200 bg-white rounded-lg px-4 py-2 text-sm focus:outline-emerald-500"
          >
            <option value="All">All Categories</option>
            <option value="Staples">Staples</option>
            <option value="Vegetables">Vegetables</option>
            <option value="Roots">Roots</option>
            <option value="Nuts & Seeds">Nuts & Seeds</option>
          </select>

          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm px-4 py-2 rounded-lg cursor-pointer"
          >
            + Add Produce
          </button>

          <button
            onClick={() => setIsCartOpen(true)}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm px-4 py-2 rounded-lg cursor-pointer"
          >
            View Sidebar Cart ({cart.length})
          </button>
        </div>
      </div>

      {/* Add Produce Form (Saves to MySQL) */}
      {showAddForm && (
        <form onSubmit={handleAddProduct} className="bg-white p-6 rounded-2xl border border-slate-200 mb-8 grid grid-cols-1 sm:grid-cols-5 gap-4">
          <input
            type="text"
            placeholder="Crop Name (e.g. Okra)"
            required
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="border border-slate-200 rounded-lg px-3 py-2 text-sm"
          />
          <input
            type="number"
            placeholder="Price in D (e.g. 150)"
            required
            value={newPrice}
            onChange={(e) => setNewPrice(e.target.value)}
            className="border border-slate-200 rounded-lg px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Unit (e.g. Basket)"
            required
            value={newUnit}
            onChange={(e) => setNewUnit(e.target.value)}
            className="border border-slate-200 rounded-lg px-3 py-2 text-sm"
          />
          <select
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            className="border border-slate-200 rounded-lg px-3 py-2 text-sm"
          >
            <option value="Vegetables">Vegetables</option>
            <option value="Staples">Staples</option>
            <option value="Roots">Roots</option>
            <option value="Nuts & Seeds">Nuts & Seeds</option>
          </select>
          <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-lg py-2 cursor-pointer">
            Save to Database
          </button>
        </form>
      )}

      {/* Produce Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {filteredProducts.map((product, index) => (
          <div key={ `${product.id}-${index}` } className="bg-white border border-slate-100 p-6 rounded-2xl shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <img src={product.image} alt={product.name} className="h-40 w-full rounded-lg object-cover" />
              <h3 className="font-bold text-slate-900 text-lg">{product.name}</h3>
              <p className="text-xs font-semibold text-emerald-600 bg-emerald-50 w-fit px-2 py-0.5 rounded-sm uppercase">
                {product.category}
              </p>
            </div>

            <div className="pt-2 border-t border-slate-50 flex items-center justify-between">
              <div>
                <p className="text-xl font-black text-slate-900">D{product.price}</p>
                <p className="text-slate-400 text-xs">per {product.unit}</p>
              </div>
              <button
                onClick={() => addToCart(product)}
                className="bg-slate-900 hover:bg-emerald-600 text-white font-medium text-xs px-3 py-2 rounded-lg cursor-pointer"
              >
                Add +
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Sidebar Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex justify-end">
          <div className="absolute inset-0" onClick={() => setIsCartOpen(false)} />
          <div className="relative bg-white w-full max-w-md h-full shadow-2xl p-6 flex flex-col justify-between">
            <div className="space-y-6 overflow-y-auto">
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <h2 className="text-xl font-bold text-slate-900">Your Basket</h2>
                <button onClick={() => setIsCartOpen(false)} className="text-slate-400 hover:text-slate-600 text-xl font-bold cursor-pointer">×</button>
              </div>

              {cart.length === 0 ? (
                <p className="text-slate-400 text-sm text-center py-12">Your cart drawer is completely empty.</p>
              ) : (
                <div className="space-y-4">
                  {cart.map((item: any) => (
                    <div key={item.id} className="flex justify-between items-center border-b border-slate-50 pb-3">
                      <div className="flex items-center gap-3">
                        <img src={item.image} alt={item.name} className="h-10 w-10 rounded object-cover" />
                        <div>
                          <h4 className="font-bold text-slate-900 text-sm">{item.name}</h4>
                          <p className="text-xs text-slate-400">D{item.price} × {item.quantity}</p>
                        </div>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700 text-xs font-semibold cursor-pointer">
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Checkout Section (Saves Order to MySQL) */}
            <div className="border-t border-slate-100 pt-4 space-y-3 bg-white">
              <input
                type="text"
                placeholder="Your Full Name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Phone Number (e.g. +220 7240653)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"
              />
              <div className="flex justify-between items-center text-slate-900 font-bold text-lg">
                <span>Subtotal:</span>
                <span>D{cartTotal}</span>
              </div>
              <button
                onClick={handlePlaceOrder}
                disabled={cart.length === 0 || ordering}
                className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 text-white font-bold py-3 rounded-xl text-sm cursor-pointer"
              >
                {ordering ? 'Saving Order...' : 'Place Order'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}