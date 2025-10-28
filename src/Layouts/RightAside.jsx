import React, { useState } from 'react';

const ReviewSection = () => {
 
  const [review, setReview] = useState('');
  const [rating, setRating] = useState(1);
  const [reviewsList, setReviewsList] = useState([]);


  const handleReviewSubmit = () => {
    if (review.trim() === '' || rating < 1 || rating > 5) {
      alert('Please enter a valid review and rating (1-5).');
      return;
    }

    const newReview = {
      review,
      rating,
    };

    setReviewsList([...reviewsList, newReview]);
    setReview(''); 
    setRating(1);  
  };

  return (
    <div className="p-6 sm:w-[350px]">
      <div className="mb-4">
        <h2 className="text-2xl font-semibold">Leave a Review</h2>
        <textarea
          value={review}
          onChange={(e) => setReview(e.target.value)}
          placeholder="Write your review here..."
          rows="4"
          className="w-full p-2 mt-2 border border-gray-300 rounded-md"
        />
      </div>
      <div className="mb-4">
        <label className="block text-lg">Rating (1 to 5):</label>
        <input
          type="number"
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          min="1"
          max="5"
          className="w-full p-2 mt-2 border border-gray-300 rounded-md"
        />
      </div>
      <button
        onClick={handleReviewSubmit}
        className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
      >
        Submit Review
      </button>

      <div className="mt-8">
        <h3 className="text-xl font-semibold">Submitted Reviews</h3>
        <div className="space-y-4 mt-4">
          {reviewsList.map((item, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-md">
              <p className="text-lg">{item.review}</p>
              <p className="text-sm text-gray-600">Rating: {item.rating}/5</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReviewSection;
