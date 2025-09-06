import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';
import { toast } from 'react-toastify';

const Collection = () => {
  const { fetchProducts, products, loading, search, showSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(true);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState('relevant');

  // Fetch all products on component mount
  useEffect(() => {
    const loadProducts = async () => {
      try {
        await fetchProducts(); // Fetch all products without filters initially
      } catch (error) {
        toast.error('Failed to load products');
        console.error('Error loading products:', error);
      }
    };
    
    loadProducts();
  }, []);

  // Apply filters and sorting whenever relevant states change
  useEffect(() => {
    applyFilter();
  }, [category, subCategory, search, showSearch, products, sortType]);

  const toggleCategory = (cat) => {
    setCategory(prev => 
      prev.includes(cat) 
        ? prev.filter(item => item !== cat)
        : [...prev, cat]
    );
  };

  const toggleSubCategory = (subCat) => {
    setSubCategory(prev => 
      prev.includes(subCat) 
        ? prev.filter(item => item !== subCat)
        : [...prev, subCat]
    );
  };

  const applyFilter = () => {
    if (!products || products.length === 0) {
      setFilterProducts([]);
      return;
    }

    let productsCopy = [...products];

    // Apply search filter
    if (showSearch && search) {
      productsCopy = productsCopy.filter(item => 
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        (item.author && item.author.toLowerCase().includes(search.toLowerCase()))
      );
    }

    // Apply category filter
    if (category.length > 0) {
      productsCopy = productsCopy.filter(item => category.includes(item.category));
    }

    // Apply sub-category filter
    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory));
    }

    // Apply sorting
    switch (sortType) {
      case 'low-high':
        productsCopy.sort((a, b) => a.price - b.price);
        break;
      case 'high-low':
        productsCopy.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        productsCopy.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        productsCopy.sort((a, b) => b.name.localeCompare(a.name));
        break;
      default:
        // Default sorting (by date or relevant)
        productsCopy.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
    }

    setFilterProducts(productsCopy);
  };

  const clearAllFilters = () => {
    setCategory([]);
    setSubCategory([]);
    setSortType('relevant');
  };

  const handleSortChange = (e) => {
    setSortType(e.target.value);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
        <span className="ml-3 text-gray-600">Loading collections...</span>
      </div>
    );
  }

  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
      
      {/* Filter Sidebar */}
      <div className='min-w-60'>
        <div className='flex justify-between items-center mb-4'>
          <p onClick={() => setShowFilter(!showFilter)} className='my-2 text-xl flex items-center gap-2 cursor-pointer'>
            FILTERS
            <img className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`} src={assets.dropdown_icon} alt="" />
          </p>
          {(category.length > 0 || subCategory.length > 0) && (
            <button 
              onClick={clearAllFilters}
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              Clear all
            </button>
          )}
        </div>
        
        {/* Category filter */}
        <div className={`border border-gray-300 rounded-lg p-5 mt-4 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='text-sm font-medium mb-4 text-gray-900'>
            CATEGORIES
          </p>
          <div className='flex flex-col gap-3 text-sm'>
            {['Thriller', 'Religious', 'Horror', 'Kids'].map((cat) => (
              <label key={cat} className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  className='w-4 h-4 text-blue-600 rounded focus:ring-blue-500'
                  checked={category.includes(cat)}
                  onChange={() => toggleCategory(cat)}
                />
                <span className="text-gray-700">{cat}</span>
                <span className="ml-auto text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                  {products.filter(p => p.category === cat).length}
                </span>
              </label>
            ))}
          </div>
        </div>
        
        {/* Subcategory filters */}
        <div className={`border border-gray-300 rounded-lg p-5 my-5 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='text-sm font-medium mb-4 text-gray-900'>
            SUB-CATEGORIES
          </p>
          <div className='flex flex-col gap-3 text-sm'>
            {['Fantasy', 'Islamic', 'Crime', 'Detective', 'Mystery'].map((subCat) => (
              <label key={subCat} className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  className='w-4 h-4 text-blue-600 rounded focus:ring-blue-500'
                  checked={subCategory.includes(subCat)}
                  onChange={() => toggleSubCategory(subCat)}
                />
                <span className="text-gray-700">{subCat}</span>
                <span className="ml-auto text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                  {products.filter(p => p.subCategory === subCat).length}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Active Filters */}
        {(category.length > 0 || subCategory.length > 0) && (
          <div className={`border border-gray-300 rounded-lg p-4 ${showFilter ? '' : 'hidden'} sm:block`}>
            <p className='text-sm font-medium mb-2 text-gray-900'>ACTIVE FILTERS</p>
            <div className='flex flex-wrap gap-2'>
              {category.map(cat => (
                <span 
                  key={cat} 
                  className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded cursor-pointer"
                  onClick={() => toggleCategory(cat)}
                >
                  {cat} ×
                </span>
              ))}
              {subCategory.map(subCat => (
                <span 
                  key={subCat} 
                  className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded cursor-pointer"
                  onClick={() => toggleSubCategory(subCat)}
                >
                  {subCat} ×
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Products Grid */}
      <div className="flex-1">
        <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6'>
          <Title text1={'ALL'} text2={'COLLECTIONS'} />
          
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600 whitespace-nowrap">Sort by:</span>
            <select 
              className='border-2 border-gray-300 text-sm px-3 py-2 rounded-md focus:border-blue-500 focus:outline-none'
              onChange={handleSortChange}
              value={sortType}
            >
              <option value="relevant">Relevant</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600 text-sm">
            Showing {filterProducts.length} of {products.length} products
            {(category.length > 0 || subCategory.length > 0 || search) && (
              <span>
                {' '}for{' '}
                {category.length > 0 && `Category: ${category.join(', ')} `}
                {subCategory.length > 0 && `Sub-category: ${subCategory.join(', ')} `}
                {search && `Search: "${search}"`}
              </span>
            )}
          </p>
        </div>

        {/* Products Grid */}
        {filterProducts.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-gray-400 text-6xl mb-4">📚</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your filters or search terms</p>
            <button 
              onClick={clearAllFilters}
              className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-8'>
            {filterProducts.map((item) => (
              <ProductItem 
                key={item._id} 
                id={item._id} 
                image={item.image} 
                name={item.name} 
                author={item.author} 
                price={item.price} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Collection