import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

// Create context
// eslint-disable-next-line react-refresh/only-export-components
export const MyContext = createContext();

export const MyProvider = ({ children }) => {
  const [stock, setStock] = useState([]);
  const [loading, setLoading] = useState(true); // Optional loading state

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("https://full-stack-stock-finder-website.onrender.com/getstock");
        setStock(response.data);
        setLoading(false);
      } catch (err) {
        console.log(err);
        setLoading(false);
      }
    };

    fetchData();
  }, []);



  return (
    <MyContext.Provider value={{ stock, loading }}>
      {children}
    </MyContext.Provider>
  );
};