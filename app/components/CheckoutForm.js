'use client';
import React, { useEffect, useState } from "react";
import {
  PaymentElement,
  LinkAuthenticationElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";

export default function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!stripe) {
      return;
    }

    const clientSecret = new URLSearchParams(window.location.search).get(
      "payment_intent_client_secret"
    );

    if (!clientSecret) {
      return;
    }

    stripe.retrievePaymentIntent(clientSecret).then(({ paymentIntent }) => {
      switch (paymentIntent.status) {
        case "succeeded":
          setMessage("تمت عملية الدفع بنجاح!");
          break;
        case "processing":
          setMessage("جاري معالجة الدفع الخاص بك.");
          break;
        case "requires_payment_method":
          setMessage("لم تنجح عملية الدفع، يرجى المحاولة مرة أخرى.");
          break;
        default:
          setMessage("حدث خطأ ما.");
          break;
      }
    });
  }, [stripe]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsLoading(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: "http://localhost:3000/success",
      },
    });

    if (error) {
      const arabicErrorMessages = {
        "Your card number is incomplete.": "رقم البطاقة غير مكتمل.",
        "Your card's expiration date is incomplete.": "تاريخ انتهاء البطاقة غير مكتمل.",
        "Your card's security code is incomplete.": "رمز الأمان الخاص بالبطاقة غير مكتمل.",
        "Your postal code is incomplete.": "الرمز البريدي غير مكتمل.",
        "Your card number is invalid.": "رقم البطاقة غير صحيح.",
        "Your card's expiration date is invalid.": "تاريخ انتهاء البطاقة غير صحيح.",
        "Your card's security code is invalid.": "رمز الأمان غير صحيح.",
        "Your card has expired.": "انتهت صلاحية البطاقة.",
        "Your card was declined.": "تم رفض البطاقة.",
        "Your card has insufficient funds.": "الرصيد غير كافي في البطاقة.",
        "An error occurred while processing your card.": "حدث خطأ أثناء معالجة البطاقة.",
        "Your email is invalid.": "البريد الإلكتروني غير صحيح.",
      };

      const translatedMessage = arabicErrorMessages[error.message] || error.message;
      
      if (error.type === "card_error" || error.type === "validation_error") {
        setMessage(translatedMessage);
      } else {
        setMessage("حدث خطأ غير متوقع.");
      }
    }

    setIsLoading(false);
  };

  // Arabic configuration for Stripe Elements
  const paymentElementOptions = {
    layout: "tabs",
    // Custom styling to support RTL
    appearance: {
      theme: 'stripe',
      variables: {
        fontFamily: 'Arial, sans-serif',
        fontSizeBase: '16px',
        spacingUnit: '6px',
        borderRadius: '8px',
        colorPrimary: '#1DBF73',
        colorBackground: '#ffffff',
        colorText: '#30313d',
        colorDanger: '#df1b41',
        spacingGridRow: '20px',
        spacingGridColumn: '20px'
      },
      rules: {
        '.Input': {
          textAlign: 'right', // RTL support
          direction: 'rtl'
        },
        '.Label': {
          textAlign: 'right',
          direction: 'rtl'
        }
      }
    },
    fields: {
      billingDetails: {
        name: 'auto',
        email: 'auto',
        phone: 'auto',
        address: {
          country: 'auto',
          line1: 'auto',
          line2: 'auto',
          city: 'auto',
          state: 'auto',
          postalCode: 'auto'
        }
      }
    }
  };

  // Remove locale from linkAuthenticationOptions - it should be set at Elements level
  const linkAuthenticationOptions = {
    // locale removed - this should be set in the parent Elements component
  };

  return (
    <div className="w-96" dir="rtl">
      <form id="payment-form" onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
            البريد الإلكتروني للتأكيد
          </label>
          <LinkAuthenticationElement
            id="link-authentication-element"
            options={linkAuthenticationOptions}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
            معلومات الدفع
          </label>
          <PaymentElement 
            id="payment-element" 
            options={paymentElementOptions}
          />
        </div>

        <button
          disabled={isLoading || !stripe || !elements}
          id="submit"
          className="border text-lg font-semibold px-5 py-3 border-[#1DBF73] bg-[#1DBF73] text-white rounded-md w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span id="button-text">
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white ml-2"></div>
                جاري المعالجة...
              </div>
            ) : (
              "ادفع الآن"
            )}
          </span>
        </button>

        {message && (
          <div 
            id="payment-message" 
            className={`mt-4 p-3 rounded-md text-center ${
              message.includes("بنجاح") 
                ? "bg-green-100 text-green-800 border border-green-200" 
                : "bg-red-100 text-red-800 border border-red-200"
            }`}
          >
            {message}
          </div>
        )}
      </form>

      {/* Custom CSS for additional RTL support */}
      <style jsx>{`
        .StripeElement {
          direction: rtl;
        }
        
        /* Loading spinner */
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </div>
  );
}