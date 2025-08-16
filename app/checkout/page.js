'use client'

import React, { useEffect, useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import axios from "axios";
import { CREATE_ORDER } from "../utils/constants";
import { Elements } from "@stripe/react-stripe-js";
import CheckoutForm from "../components/CheckoutForm";
import { useSearchParams } from "next/navigation";

const stripePromise = loadStripe("pk_test_51RTFBEP6ETRyCtCPeg2bNOfiqnWGFKO4vJXcvSTCzSiKjaFHOQ8dbOYNfCogPdqGu7l5PelgXjQgeygRK6V0cSpK00sdrirVNu");

function Checkout() {
  const [clientSecret, setClientSecret] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [notes, setNotes] = useState("");
  const router = useSearchParams();
  const gigId = router.get("gigId");
  
  const today = new Date().toISOString().split('T')[0];

  // Auto-fill form fields from URL parameters
  useEffect(() => {
    const dateFromUrl = router.get("date");
    const notesFromUrl = router.get("notes");
    
    if (dateFromUrl) {
      setSelectedDate(dateFromUrl);
    }
    
    if (notesFromUrl) {
      // Decode URL-encoded notes
      setNotes(decodeURIComponent(notesFromUrl));
    }
  }, [router]);

  useEffect(() => {
    const createOrderIntent = async () => {
      if (!selectedDate) return;
      
      try {
        setLoading(true);
        setError("");
        
        const { data } = await axios.post(
          CREATE_ORDER,
          { 
            gigId,
            requestedDate: selectedDate,
            notes: notes.trim() || null
          },
          { withCredentials: true }
        );
        
        setClientSecret(data.clientSecret);
      } catch (err) {
        console.error(err);
        if (err.response?.data) {
          setError(err.response.data);
        } else {
          setError("حدث خطأ أثناء إنشاء الطلب");
        }
        setClientSecret("");
      } finally {
        setLoading(false);
      }
    };
    
    if (gigId && selectedDate) {
      createOrderIntent();
    }
  }, [gigId, selectedDate, notes]);

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
    setError(""); // Clear any previous errors
  };

  const handleNotesChange = (e) => {
    setNotes(e.target.value);
  };

  const appearance = {
    theme: "stripe",
  };
  
  const options = {
    clientSecret,
    appearance,
  };

  return (
    <div className="min-h-[80vh] max-w-4xl mx-auto px-6 py-8 flex flex-col gap-8 items-center">
      <h1 className="text-3xl font-bold text-center">
        يرجى إكمال بيانات الطلب والدفع
      </h1>
      
      {/* Order Details Form */}
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-xl p-6 shadow-lg">
        <h2 className="text-xl font-semibold mb-4">تفاصيل الطلب</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              التاريخ المطلوب *
            </label>
            <input
              type="date"
              min={today}
              value={selectedDate}
              onChange={handleDateChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              يرجى اختيار التاريخ المطلوب لتنفيذ الخدمة
            </p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ملاحظات إضافية
            </label>
            <textarea
              rows={4}
              value={notes}
              onChange={handleNotesChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="اكتب أي متطلبات خاصة أو تفاصيل إضافية..."
              maxLength={500}
            />
            <p className="text-xs text-gray-500 mt-1">
              {notes.length}/500 حرف
            </p>
          </div>
        </div>
        
        {error && (
          <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            <p className="text-sm">{error}</p>
          </div>
        )}
        
        {loading && (
          <div className="mt-4 p-3 bg-blue-100 border border-blue-400 text-blue-700 rounded-lg">
            <p className="text-sm">جاري تحضير الطلب...</p>
          </div>
        )}
      </div>
      
      {/* Payment Form */}
      {clientSecret && selectedDate && !loading && (
        <div className="w-full max-w-md">
          <h2 className="text-xl font-semibold mb-4 text-center">الدفع</h2>
          <Elements options={options} stripe={stripePromise}>
            <CheckoutForm />
          </Elements>
        </div>
      )}
      
      {!selectedDate && (
        <div className="text-center text-gray-500">
          <p>يرجى اختيار التاريخ المطلوب لمتابعة عملية الدفع</p>
        </div>
      )}
    </div>
  );
}

export default Checkout;