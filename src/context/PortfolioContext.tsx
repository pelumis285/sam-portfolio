import React, { createContext, useContext, useState, useEffect } from 'react';

const PortfolioContext = createContext<any>(null);

export const PortfolioProvider = ({ children }: { children: React.ReactNode }) => {
  const [portfolioData, setPortfolioData] = useState<any>({});
  // This is your Ubuntu Server's API URL
  const API_URL = 'http://74.208.18.70:5000/api/portfolio';

  // Load data from the database when the site opens
  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setPortfolioData(data))
      .catch(err => console.error("Error loading from database:", err));
  }, []);

  // Save data to the database
  const savePortfolioData = async (newData: any) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newData),
      });
      if (response.ok) {
        setPortfolioData(newData);
        alert("Portfolio saved successfully to the cloud!");
      }
    } catch (error) {
      console.error("Error saving to database:", error);
      alert("Failed to save. Check terminal logs.");
    }
  };

  return (
    <PortfolioContext.Provider value={{ portfolioData, savePortfolioData }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => useContext(PortfolioContext);