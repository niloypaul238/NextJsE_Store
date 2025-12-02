"use client";
import { createContext, useState } from "react";

export const MyContext = createContext();

export function   Context ({ children }) {
  const [value, setValue] = useState([]);

  return (
    <MyContext.Provider value={[value, setValue]}>
      {children}
    </MyContext.Provider>
  );
}
