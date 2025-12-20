import { useState, useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { Breadcrumb } from '../Common';
import FilterSidebar from './FilterSidebar';
import ProductGrid from './ProductGrid';
import Pagination from './Pagination';
import { products } from '../../data/products';
import { categoryNames, subcategoryNames } from '../../data/productDetails';
import './ShopPage.css';

const ShopPage = () => {
  const { category, subcategory } = useParams();

  // State
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 500 });
  const [selectedRating, setSelectedRating] = useState(0);
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Toggle body class when mobile filter opens/closes
  useEffect(() => {
    if (isMobileFilterOpen) {
      document.body.classList.add('filter-open');
    } else {
      document.body.classList.remove('filter-open');
    }
  }, [isMobileFilterOpen]);

  const PRODUCTS_PER_PAGE = 9;

  // Get page title and description based on category
  const getPageInfo = () => {
    if (subcategory) {
      return {
        title: subcategoryNames[subcategory] || subcategory,
        description: `Browse our collection of ${subcategoryNames[subcategory] || subcategory}`,
      };
    }
    if (category) {
      const categoryTitles = {
        clothing: { title: 'Clothing', description: 'Discover the latest fashion trends for men, women, and kids' },
        'fancy-items': { title: 'Fancy Items', description: 'Explore elegant jewelry, accessories, and decorative items' },
        stationery: { title: 'Stationery', description: 'Premium office supplies, writing materials, and art supplies' },
        machinery: { title: 'Machinery & Equipment', description: 'Professional tools and equipment for every project' },
      };
      return categoryTitles[category] || { title: 'Shop', description: 'Browse all products' };
    }
    return { title: 'All Products', description: 'Browse our complete collection' };
  };

  const pageInfo = getPageInfo();

  // Get subcategories for the current category
  const getSubcategories = () => {
    const subcategoryMap = {
      clothing: [
        { id: 'mens', name: "Men's Clothing" },
        { id: 'womens', name: "Women's Clothing" },
        { id: 'kids', name: "Kids' Clothing" },
      ],
      'fancy-items': [
        { id: 'jewelry', name: 'Jewelry' },
        { id: 'accessories', name: 'Accessories' },
        { id: 'decorative', name: 'Decorative Items' },
      ],
      stationery: [
        { id: 'office', name: 'Office Supplies' },
        { id: 'writing', name: 'Writing Materials' },
        { id: 'art', name: 'Art Supplies' },
      ],
      machinery: [
        { id: 'power-tools', name: 'Power Tools' },
        { id: 'hand-tools', name: 'Hand Tools' },
        { id: 'industrial', name: 'Industrial Equipment' },
      ],
    };

    if (category && subcategoryMap[category]) {
      return subcategoryMap[category].map((sub) => ({
        ...sub,
        count: products.filter((p) => p.category === category && p.subcategory === sub.id).length,
      }));
    }

    // If no category, show all main categories
    return [
      { id: 'clothing', name: 'Clothing', count: products.filter((p) => p.category === 'clothing').length },
      { id: 'fancy-items', name: 'Fancy Items', count: products.filter((p) => p.category === 'fancy-items').length },
      { id: 'stationery', name: 'Stationery', count: products.filter((p) => p.category === 'stationery').length },
      { id: 'machinery', name: 'Machinery & Equipment', count: products.filter((p) => p.category === 'machinery').length },
    ];
  };

  const filterCategories = getSubcategories();

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by main category
    if (category) {
      result = result.filter((p) => p.category === category);
    }

    // Filter by subcategory
    if (subcategory) {
      result = result.filter((p) => p.subcategory === subcategory);
    }

    // Filter by selected subcategories
    if (selectedCategories.length > 0) {
      if (category) {
        result = result.filter((p) => selectedCategories.includes(p.subcategory));
      } else {
        result = result.filter((p) => selectedCategories.includes(p.category));
      }
    }

    // Filter by price range
    result = result.filter((p) => p.price >= priceRange.min && p.price <= priceRange.max);

    // Filter by rating
    if (selectedRating > 0) {
      result = result.filter((p) => p.rating >= selectedRating);
    }

    // Sort
    switch (sortBy) {
      case 'newest':
        result = result.filter((p) => p.isNew).concat(result.filter((p) => !p.isNew));
        break;
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'name-asc':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
      default:
        // featured - bestsellers first
        result = result.filter((p) => p.isBestSeller).concat(result.filter((p) => !p.isBestSeller));
    }

    return result;
  }, [category, subcategory, selectedCategories, priceRange, selectedRating, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  // Reset page when filters change
  useEffect(() => {
    // Use setTimeout to make state update asynchronous
    setTimeout(() => {
      setCurrentPage(1);
    });
  }, [category, subcategory, selectedCategories, priceRange, selectedRating, sortBy]);

  // Reset filters when category changes
  useEffect(() => {
    // Use setTimeout to make state updates asynchronous
    setTimeout(() => {
      setSelectedCategories([]);
      setPriceRange({ min: 0, max: 500 });
      setSelectedRating(0);
    });
  }, [category, subcategory]);

  // Handlers
  const handleCategoryChange = (categoryId) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((c) => c !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleClearFilters = () => {
    setSelectedCategories([]);
    setPriceRange({ min: 0, max: 500 });
    setSelectedRating(0);
  };

  // Build breadcrumb items
  const breadcrumbItems = [
    { label: 'Shop', href: '/shop' },
  ];

  if (category) {
    breadcrumbItems.push({
      label: categoryNames[category] || category,
      href: subcategory ? `/categories/${category}` : null,
    });
  }

  if (subcategory) {
    breadcrumbItems.push({
      label: subcategoryNames[subcategory] || subcategory,
      href: null,
    });
  }

  return (
    <main className="shop-page">
      {/* Breadcrumb */}
      <Breadcrumb items={breadcrumbItems} />

      {/* Page Header */}
      <div className="shop-header">
        <div className="container">
          <h1 className="shop-title">{pageInfo.title}</h1>
          <p className="shop-description">{pageInfo.description}</p>
        </div>
      </div>

      {/* Shop Content */}
      <div className="shop-content">
        <div className="container">
          <div className="shop-layout">
            {/* Sidebar */}
            <FilterSidebar
              categories={filterCategories}
              selectedCategories={selectedCategories}
              onCategoryChange={handleCategoryChange}
              priceRange={priceRange}
              onPriceChange={setPriceRange}
              selectedRating={selectedRating}
              onRatingChange={setSelectedRating}
              onClearFilters={handleClearFilters}
              isMobileOpen={isMobileFilterOpen}
              onMobileClose={() => setIsMobileFilterOpen(false)}
            />

            {/* Main Content */}
            <div className="shop-main">
              <ProductGrid
                products={paginatedProducts}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                sortBy={sortBy}
                onSortChange={setSortBy}
                totalProducts={filteredProducts.length}
                onFilterToggle={() => setIsMobileFilterOpen(true)}
              />

              {/* Pagination */}
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ShopPage;
