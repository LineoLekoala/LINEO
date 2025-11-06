import React, { useEffect, useState } from "react";
import { db, auth } from "../../firebase";
import { collection, query, where, onSnapshot, deleteDoc, doc } from "firebase/firestore";
import ReviewForm from "./ReviewForm";
import './reviews.css';

const ReviewsList = ({ movieId }) => {
  const [reviews, setReviews] = useState([]);
  const [editingReview, setEditingReview] = useState(null);

  const currentUser = auth.currentUser;

  useEffect(() => {
    const q = query(collection(db, "reviews"), where("movieId", "==", movieId));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const revs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setReviews(revs);
    });
    return unsubscribe;
  }, [movieId]);

  const handleDelete = async (reviewId) => {
    if (!window.confirm("Are you sure you want to delete this review?")) return;
    await deleteDoc(doc(db, "reviews", reviewId));
  };

  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : 0;

  return (
    <div className="mt-6">
      <h3 className="text-xl font-semibold mb-3">⭐ Average Rating: {averageRating}/5</h3>

      {currentUser && editingReview && (
        <ReviewForm
          movieId={movieId}
          existingReview={editingReview}
          onReviewUpdated={() => setEditingReview(null)}
        />
      )}

      {reviews.length === 0 && <p>No reviews yet.</p>}

      {reviews.map((r) => (
        <div
          key={r.id}
          className="bg-white shadow p-3 mb-3 rounded border border-gray-200"
        >
          <p className="font-bold text-yellow-600">⭐ {r.rating}/5</p>
          <p>{r.review}</p>
          <small className="text-gray-500">
            {r.username} • {r.createdAt?.toDate().toLocaleString()}
          </small>

          {currentUser && currentUser.uid === r.userId && (
            <div className="mt-2 flex gap-2">
              <button
                onClick={() => setEditingReview(r)}
                className="bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(r.id)}
                className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ReviewsList;
