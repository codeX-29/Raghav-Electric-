import React, { useState, useEffect, useMemo } from 'react';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Sample products data - wrapped in useMemo to prevent re-creation on every render
  const allProducts = useMemo(() => [
    {
      id: 1,
      name: 'LED Smart Bulbs',
      price: 299,
      image: 'https://tse1.mm.bing.net/th/id/OIP.NDFvGNmLZlfzofR9smbzagHaHa?r=0&cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3',
      category: 'Lighting',
      description: 'Energy-efficient smart LED bulbs with app control'
    },
    {
      id: 2,
      name: 'Circuit Breakers',
      price: 1299,
      image: 'https://c8.alamy.com/comp/J0C3MH/worker-testing-circuit-breakers-in-electricity-substation-J0C3MH.jpg',
      category: 'Safety',
      description: 'High-quality circuit breakers for electrical safety'
    },
    {
      id: 3,
      name: 'Power Outlets',
      price: 199,
      image: 'https://thf.bing.com/th/id/OIP.1ZJfQ_lMgc2ky1gh9D0yuAHaG5?w=185&h=180&c=7&r=0&o=5&cb=thfc1&pid=1.7',
      category: 'Accessories',
      description: 'Modern power outlets with USB charging ports'
    },
    {
      id: 4,
      name: 'Ceiling Fans',
      price: 2499,
      image: 'https://tse3.mm.bing.net/th/id/OIP.mm59IZ8dwCFxPanhcHU32gAAAA?r=0&cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3',
      category: 'Appliances',
      description: 'Energy-efficient ceiling fans with remote control'
    },
    {
      id: 5,
      name: 'Extension Cords',
      price: 399,
      image: 'https://i5.walmartimages.com/seo/Cord-Reel-60-ft-Extension-Cord-4-Power-Outlets-u2013-14-AWG-SJTW-Cable-Heavy-Duty-High-Visibility-Power-Cord_9a5b5a14-75b7-4efe-97ca-59aef3b3fe9f.d9aea2d5c86b0f503b1c4ef4111f3155.jpeg',
      category: 'Accessories',
      description: 'Heavy-duty extension cords for indoor/outdoor use'
    },
    {
      id: 6,
      name: 'LED Strip Lights',
      price: 599,
      image: 'https://i.pinimg.com/originals/81/2b/f8/812bf850c6f7aa80973d409a24dbfc8c.jpg',
      category: 'Lighting',
      description: 'RGB LED strip lights for decorative lighting'
    },
    {
      id: 7,
      name: 'Voltage Stabilizer',
      price: 3499,
      image: 'https://tse4.mm.bing.net/th/id/OIP.vIoqnX9XGixSaxrnD22XTwHaE8?r=0&cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3',
      category: 'Safety',
      description: 'Automatic voltage stabilizer for home appliances'
    },
    {
      id: 8,
      name: 'Smart Switches',
      price: 799,
      image: 'https://tse2.mm.bing.net/th/id/OIP.z7UW9g757kSKHnU6PU142AHaHa?r=0&cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3',
      category: 'Accessories',
      description: 'WiFi-enabled smart switches with voice control'
    },
    {
      id: 9,
      name: 'Water Heater',
      price: 8999,
      image: 'https://thf.bing.com/th/id/OIP.ZPI8JgkkWs0q8MeO_bwOXAHaHa?w=201&h=200&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3',
      category: 'Appliances',
      description: 'Instant electric water heater with safety features'
    }
  ], []);

  const categories = ['All', 'Lighting', 'Safety', 'Accessories', 'Appliances'];

  useEffect(() => {
    setProducts(allProducts);
    setFilteredProducts(allProducts);
  }, [allProducts]);

  useEffect(() => {
    let filtered = products;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  }, [selectedCategory, searchTerm, products]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-primary-600 text-white section-padding">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Products</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            Discover our comprehensive range of electrical products for all your needs
          </p>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="py-8 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <svg
                className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                    selectedCategory === category
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 text-sm text-gray-600">
            Showing {filteredProducts.length} of {products.length} products
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map((product) => (
                <div key={product.id} className="card p-6 group hover:scale-105 transition-transform duration-300">
                  <div className="aspect-square mb-4 overflow-hidden rounded-lg bg-gray-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div>
                    <span className="inline-block bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded-full mb-2">
                      {product.category}
                    </span>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-primary-600">
                        ₹{product.price.toLocaleString()}
                      </span>
                      <button className="btn-primary text-sm px-4 py-2">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Need Help Choosing?</h2>
          <p className="text-xl text-primary-100 mb-8">
            Our experts are here to help you find the perfect electrical solutions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+919876543210" className="btn-primary bg-electric-yellow text-gray-900 hover:bg-yellow-400">
              Call Our Experts
            </a>
            <a href="https://wa.me/919876543210" className="btn-secondary bg-white text-primary-600 hover:bg-gray-100">
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;
