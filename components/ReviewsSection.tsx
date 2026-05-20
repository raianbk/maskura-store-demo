import React from 'react';
import { CheckCircle2, Star } from 'lucide-react';

export const ReviewsSection: React.FC<{ productId: number }> = ({ productId }) => {
  // Mock reviews data – in real app this would be fetched from an API
  const reviews = [
    {
      id: 1,
      rating: 5,
      author: 'Alice Johnson',
      comment: 'Excellent quality, fast shipping! Highly recommend.',
    },
    {
      id: 2,
      rating: 4,
      author: 'Bob Smith',
      comment: 'Great product, minor packaging issue but resolved quickly.',
    },
    {
      id: 3,
      rating: 5,
      author: 'Catherine Lee',
      comment: 'Love it! Will buy more accessories soon.',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation this would POST to the backend.
    alert('Thank you for your review! It will appear after moderation.');
  };

  return (
    <section className="mt-12 border-t border-slate-200 pt-6">
      <h2 className="text-2xl font-bold text-slate-900 mb-4">Customer Reviews</h2>

      {/* Reviews List */}
      <div className="space-y-6">
        {reviews.map((review) => (
          <div key={review.id} className="flex items-start gap-4">
            <div className="flex flex-col items-center w-12">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < review.rating ? 'fill-current text-amber-400' : 'text-slate-300'}`}
                  />
                ))}
              </div>
              <span className="mt-1 text-xs font-semibold text-slate-600">{review.author}</span>
            </div>
            <p className="text-slate-700 leading-relaxed">{review.comment}</p>
          </div>
        ))}
      </div>

      {/* Review Form */}
      <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
        <h3 className="text-xl font-semibold text-slate-800">Leave a Review</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Your name"
            required
            className="border border-slate-300 rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-red-500"
          />
          <input
            type="email"
            placeholder="Email address"
            required
            className="border border-slate-300 rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>
        <textarea
          placeholder="Your review"
          required
          className="w-full border border-slate-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-red-500"
          rows={4}
        />
        <button
          type="submit"
          className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-xl transition-colors"
        >
          <CheckCircle2 className="w-4 h-4" /> Submit Review
        </button>
      </form>
    </section>
  );
};
