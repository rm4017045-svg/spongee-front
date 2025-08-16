export const HOST = process.env.NEXT_PUBLIC_SERVER_URL;
export const IMAGES_URL = `${HOST}/uploads`;
export const API_URL = `${HOST}/api`;
export const AUTH_ROUTES = `${API_URL}/auth`;
export const SIGNUP_ROUTE = `${AUTH_ROUTES}/signup`;
export const LOGIN_ROUTE = `${AUTH_ROUTES}/login`;
export const SOCIAL_LOGIN_ROUTE = `${AUTH_ROUTES}/social-login`;
export const GET_USER_INFO = `${AUTH_ROUTES}/get-user-info`;
export const SET_USER_INFO = `${AUTH_ROUTES}/set-user-info`;
export const SET_USER_IMAGE = `${AUTH_ROUTES}/set-user-image`;
export const ORDERS_ROUTES = `${API_URL}/orders`;
export const MESSAGES_ROUTES = `${API_URL}/messages`;
export const DASHBOARD_DATA_ROUTES = `${API_URL}/seller-dashboard`;

export const FORGOT_PASSWORD_ROUTE = `${AUTH_ROUTES}/forgot-password`;
export const RESET_PASSWORD_ROUTE = `${AUTH_ROUTES}/reset-password`;
export const VALIDATE_RESET_TOKEN_ROUTE = `${AUTH_ROUTES}/validate-reset-token`;

export const VERIFY_EMAIL_ROUTE = `${AUTH_ROUTES}/verify-email`;
export const RESEND_VERIFICATION_CODE_ROUTE = `${AUTH_ROUTES}/resend-verification-code`;

export const GOOGLE_LOGIN_ROUTE = `${HOST}/api/auth/google-login`;
export const LOGOUT_ROUTE = `${HOST}/api/auth/logout`;



export const GIG_ROUTES = `${API_URL}/gigs`;
export const ADD_GIG_ROUTE = `${GIG_ROUTES}/add`;
export const GET_USER_GIGS_ROUTE = `${GIG_ROUTES}/get-user-gigs`;
export const GET_GIG_DATA = `${GIG_ROUTES}/get-gig-data`;
export const EDIT_GIG_DATA = `${GIG_ROUTES}/edit-gig`;
export const SEARCH_GIGS_ROUTE = `${GIG_ROUTES}/search-gigs`;

export const CHECK_USER_ORDERED_GIG_ROUTE = `${GIG_ROUTES}/check-gig-order`;
export const ADD_REVIEW = `${GIG_ROUTES}/add-review`;


export const CREATE_ORDER = `${ORDERS_ROUTES}/create-order`;
export const ORDER_SUCCESS_ROUTE = `${ORDERS_ROUTES}/success`;
export const GET_BUYER_ORDERS_ROUTE = `${ORDERS_ROUTES}/get-buyer-orders`;
export const GET_SELLER_ORDERS_ROUTE = `${ORDERS_ROUTES}/get-seller-orders`;

export const GET_MESSAGES = `${MESSAGES_ROUTES}/get-messages`;
export const ADD_MESSAGE = `${MESSAGES_ROUTES}/add-message`;
export const GET_UNREAD_MESSAGES = `${MESSAGES_ROUTES}/unread-messages`;
export const MARK_AS_READ_ROUTE = `${MESSAGES_ROUTES}/mark-as-read`;

export const GET_SELLER_DASHBOARD_DATA = `${DASHBOARD_DATA_ROUTES}/seller`;
