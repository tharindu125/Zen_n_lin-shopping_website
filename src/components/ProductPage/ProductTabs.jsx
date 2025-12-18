import { useState } from 'react';
import { FaStar, FaThumbsUp, FaCheckCircle } from 'react-icons/fa';

const ProductTabs = ({ details, reviews }) => {
  const [activeTab, setActiveTab] = useState('description');

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'specifications', label: 'Specifications' },
    { id: 'reviews', label: `Reviews (${reviews.length})` },
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <FaStar key={i} className={i < rating ? 'star filled' : 'star empty'} />
    ));
  };

  const calculateRatingStats = () => {
    const stats = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach((review) => {
      stats[review.rating]++;
    });
    return stats;
  };

  const averageRating = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : 0;

  const ratingStats = calculateRatingStats();

  return (
    <div className="product-tabs" id="reviews">
      {/* Tab Navigation */}
      <div className="tabs-nav">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="tabs-content">
        {/* Description Tab */}
        {activeTab === 'description' && (
          <div className="tab-panel description-panel">
            <div className="description-text">
              {details.description?.split('\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {details.features && details.features.length > 0 && (
              <div className="features-list">
                <h3>Key Features</h3>
                <ul>
                  {details.features.map((feature, index) => (
                    <li key={index}>
                      <FaCheckCircle className="feature-icon" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Specifications Tab */}
        {activeTab === 'specifications' && (
          <div className="tab-panel specifications-panel">
            <table className="specs-table">
              <tbody>
                {Object.entries(details.specifications || {}).map(([key, value]) => (
                  <tr key={key}>
                    <th>{key}</th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Reviews Tab */}
        {activeTab === 'reviews' && (
          <div className="tab-panel reviews-panel">
            {/* Reviews Summary */}
            <div className="reviews-summary">
              <div className="average-rating">
                <span className="rating-number">{averageRating}</span>
                <div className="rating-stars">{renderStars(Math.round(averageRating))}</div>
                <span className="total-reviews">Based on {reviews.length} reviews</span>
              </div>

              <div className="rating-breakdown">
                {[5, 4, 3, 2, 1].map((star) => (
                  <div key={star} className="rating-bar">
                    <span className="star-label">{star} stars</span>
                    <div className="bar-container">
                      <div
                        className="bar-fill"
                        style={{
                          width: `${reviews.length ? (ratingStats[star] / reviews.length) * 100 : 0}%`,
                        }}
                      />
                    </div>
                    <span className="bar-count">{ratingStats[star]}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Write Review Button */}
            <div className="write-review-section">
              <button className="write-review-btn">Write a Review</button>
            </div>

            {/* Reviews List */}
            <div className="reviews-list">
              {reviews.map((review) => (
                <div key={review.id} className="review-card">
                  <div className="review-header">
                    <div className="reviewer-info">
                      <span className="reviewer-name">{review.userName}</span>
                      {review.verified && (
                        <span className="verified-badge">
                          <FaCheckCircle /> Verified Purchase
                        </span>
                      )}
                    </div>
                    <span className="review-date">
                      {new Date(review.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                  </div>

                  <div className="review-rating">{renderStars(review.rating)}</div>

                  <h4 className="review-title">{review.title}</h4>
                  <p className="review-comment">{review.comment}</p>

                  <div className="review-footer">
                    <button className="helpful-btn">
                      <FaThumbsUp />
                      <span>Helpful ({review.helpful})</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductTabs;
