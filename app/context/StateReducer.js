import { reducerCases } from "./constants";

export const initialState = {
  showLoginModal: false,
  showSignupModal: false,
  showForgotPasswordModal: false,
  userInfo: undefined,
  isSeller: false,
  gigData: undefined,
  hasOrdered: false,
  reloadReviews: false,
  showEmailVerificationModal: false,
  pendingUserEmail: null,
  reviewInfo: null,
};

export default function reducer(state, action) {
  switch (action.type) {
    case reducerCases.TOGGLE_LOGIN_MODAL:
      return {
        ...state,
        showLoginModal: action.showLoginModal,
        showSignupModal: action.showLoginModal ? false : state.showSignupModal,
        showForgotPasswordModal: action.showLoginModal ? false : state.showForgotPasswordModal,
      };

    case reducerCases.TOGGLE_SIGNUP_MODAL:
      return {
        ...state,
        showSignupModal: action.showSignupModal,
        showLoginModal: action.showSignupModal ? false : state.showLoginModal,
        showForgotPasswordModal: action.showSignupModal ? false : state.showForgotPasswordModal,
      };

    case reducerCases.TOGGLE_FORGOT_PASSWORD_MODAL:
      return {
        ...state,
        showForgotPasswordModal: action.showForgotPasswordModal,
        showLoginModal: action.showForgotPasswordModal ? false : state.showLoginModal,
        showSignupModal: action.showForgotPasswordModal ? false : state.showSignupModal,
      };

    case reducerCases.CLOSE_AUTH_MODAL:
      return {
        ...state,
        showLoginModal: false,
        showSignupModal: false,
        showForgotPasswordModal: false,
      };

    case reducerCases.SET_USER:
      return {
        ...state,
        userInfo: action.userInfo,
      };

    case reducerCases.LOGOUT_USER:
      return {
        ...initialState,
        showLoginModal: false,
        showSignupModal: false,
        showForgotPasswordModal: false,
      };

    case reducerCases.TOGGLE_EMAIL_VERIFICATION_MODAL:
      return {
        ...state,
        showEmailVerificationModal: action.showEmailVerificationModal,
      };

    case reducerCases.CLOSE_EMAIL_VERIFICATION_MODAL:
      return {
        ...state,
        showEmailVerificationModal: false,
        pendingUserEmail: null,
      };

    case reducerCases.SET_PENDING_USER_EMAIL:
      return {
        ...state,
        pendingUserEmail: action.email,
      };

    case reducerCases.SWITCH_MODE:
      return {
        ...state,
        isSeller: !state.isSeller,
      };

    case reducerCases.SET_GIG_DATA:
      return {
        ...state,
        gigData: action.gigData,
      };

    case reducerCases.HAS_USER_ORDERED_GIG:
      return {
        ...state,
        hasOrdered: action.hasOrdered,
      };

    case reducerCases.SET_REVIEW_INFO:
      return {
        ...state,
        reviewInfo: action.reviewInfo,
      };

    case reducerCases.ADD_REVIEW:
      if (!state.gigData) {
        return state;
      }

      const currentReviews = state.gigData.reviews || [];
      const newReviews = [...currentReviews, action.newReview];

      // Recalculate average rating
      let totalRating = 0;
      newReviews.forEach(review => {
        totalRating += review.rating;
      });
      const newAverageRating = (totalRating / newReviews.length).toFixed(1);

      // Update review info to reflect that user can no longer review (at least this specific order)
      const updatedReviewInfo = state.reviewInfo ? {
        ...state.reviewInfo,
        canReview: false, // They just submitted a review
        reviewedOrders: (state.reviewInfo.reviewedOrders || 0) + 1
      } : null;

      return {
        ...state,
        gigData: {
          ...state.gigData,
          reviews: newReviews,
          averageRating: parseFloat(newAverageRating),
          totalReviews: newReviews.length,
        },
        reviewInfo: updatedReviewInfo,
      };

    default:
      return state;
  }
}