import React, { useState, useEffect } from "react";
import { db, auth } from "../../firebase";
import { collection, addDoc, Timestamp, query, where, getDocs, updateDoc, doc } from "firebase/firestore";
import './reviews.css';

const ReviewForm = ({ movieId, existingReview, onReviewUpdated }) => {
  const [rating, setRating] = useState(existingReview?.rating || 0);
  const [review, setReview] = useState(existingReview?.review || "");

  useEffect(() => {
    setRating(existingReview?.rating || 0);
    setReview(existingReview?.review || "");
  }, [existingReview]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    if (!user) return alert("You must be logged in to review.");

    if (rating === 0 || review.trim() === "") {
      alert("Please enter both rating and review.");
      return;
    }

    try {
      const reviewsRef = collection(db, "reviews");
      if (existingReview) {
        // Update existing review
        await updateDoc(doc(db, "reviews", existingReview.id), {
          rating,
          review,
          updatedAt: Timestamp.now(),
        });
        onReviewUpdated(); // refresh list
        alert("Review updated!");
      } else {
        // Add new review
        await addDoc(reviewsRef, {
          movieId,
          userId: user.uid,
          username: user.displayName || "Anonymous",
          rating,
          review,
          createdAt: Timestamp.now(),
        });
        alert("Review submitted!");
      }
      setRating(0);
      setReview("");
    } catch (error) {
      console.error("Error saving review:", error);
      alert("Failed to save review.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-100 p-4 rounded-lg mt-6">
      <h3 className="text-lg font-semibold mb-2">
        {existingReview ? "Edit Your Review" : "Add Your Review"}
      </h3>

      <label className="block mb-1">Rating (1–5)</label>
      <input
        type="number"
        min="1"
        max="5"
        value={rating}
        onChange={(e) => setRating(Number(e.target.value))}
        className="border p-2 w-full rounded mb-3"
      />

      <textarea
        placeholder="Write your review..."
        value={review}
        onChange={(e) => setReview(e.target.value)}
        className="border p-2 w-full rounded mb-3"
      ></textarea>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        {existingReview ? "Update Review" : "Submit Review"}
      </button>
    </form>
  );
};

export default ReviewForm;
