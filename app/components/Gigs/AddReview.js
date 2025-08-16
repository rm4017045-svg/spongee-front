"use client";
import { useStateProvider } from "../../context/StateContext";
import { reducerCases } from "../../context/constants";
import { ADD_REVIEW } from "../../utils/constants";
import axios from "axios";
import { useParams } from "next/navigation";
import React, { useState } from "react";
import { FaStar } from "react-icons/fa";

function AddReview() {
  const [{ gigData }, dispatch] = useStateProvider();
  const [data, setData] = useState({ reviewText: "", rating: 0 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const { id: gigId } = useParams();

  const addReview = async () => {
    // Validation
    if (!data.reviewText.trim()) {
      setError("Please enter a review text");
      return;
    }
    if (data.rating === 0) {
      setError("Please select a rating");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const response = await axios.post(
        `${ADD_REVIEW}/${gigId}`,
        { 
          reviewText: data.reviewText.trim(),
          rating: data.rating 
        },
        { withCredentials: true }
      );

      if (response.status === 201) {
        // Reset form
        setData({ reviewText: "", rating: 0 });
        setSuccess(true);
        
        // Update state with new review
        dispatch({
          type: reducerCases.ADD_REVIEW,
          newReview: response.data.newReview,
        });

        // Clear success message after 3 seconds
        setTimeout(() => setSuccess(false), 3000);
      }
    } catch (err) {
      console.error("Error adding review:", err);
      if (err.response?.status === 400) {
        setError(err.response.data || "Invalid review data");
      } else if (err.response?.status === 401) {
        setError("You must be logged in to add a review");
      } else {
        setError("Failed to add review. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Don't render if no gig data
  if (!gigData) {
    return null;
  }

  return (
    <div className="mb-10">
      <h3 className="text-2xl my-5 font-normal text-[#404145]">
        Give a Review
      </h3>

      <div className="flex flex-col items-start justify-start gap-3">
        {error && (
          <div className="w-4/6 p-3 text-red-700 bg-red-100 border border-red-300 rounded">
            {error}
          </div>
        )}
        
        {success && (
          <div className="w-4/6 p-3 text-green-700 bg-green-100 border border-green-300 rounded">
            Review added successfully!
          </div>
        )}

        <textarea
          name="reviewText"
          id="reviewText"
          onChange={(e) => {
            setData({ ...data, reviewText: e.target.value });
            setError(""); // Clear error when user starts typing
          }}
          value={data.reviewText}
          className="block p-2.5 w-4/6 text-sm text-gray-900 bg-gray-50 rounded border border-gray-300 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Add Review"
          disabled={isSubmitting}
          rows={4}
        />
        
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((num) => (
            <FaStar
              key={num}
              className={`cursor-pointer text-xl ${
                data.rating >= num ? "text-yellow-400" : "text-gray-300"
              } ${isSubmitting ? "cursor-not-allowed opacity-50" : ""}`}
              onClick={() => {
                if (!isSubmitting) {
                  setData({ ...data, rating: num });
                  setError(""); // Clear error when user selects rating
                }
              }}
            />
          ))}
        </div>
        
        <button
          className={`flex items-center text-white py-2 justify-center text-md relative rounded px-5 ${
            isSubmitting 
              ? "bg-gray-400 cursor-not-allowed" 
              : "bg-[#1DBF73] hover:bg-[#19a463]"
          }`}
          onClick={addReview}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Adding Review..." : "Add Review"}
        </button>
      </div>
    </div>
  );
}

export default AddReview;