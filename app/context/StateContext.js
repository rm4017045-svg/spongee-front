// context/StateContext.js
"use client";

import { createContext, useContext, useReducer } from "react";
import reducer, { initialState } from "./StateReducer";

export const StateContext = createContext();

export default function StateProvider({ children }) {
  return (
    <StateContext.Provider value={useReducer(reducer, initialState)}>
      {children}
    </StateContext.Provider>
  );
}

export const useStateProvider = () => useContext(StateContext);