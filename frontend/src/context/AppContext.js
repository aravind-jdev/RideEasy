import React, { createContext, useState } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [activeRoute, setActiveRoute] = useState(null);
  const [activeJourney, setActiveJourney] = useState(null);
  const [activeTicket, setActiveTicket] = useState(null);
  
  // Mock User Session
  const [user, setUser] = useState({
    userId: 'U123',
    name: "Arun Kumar",
    gender: "Male",
    age: 28,
    mobile: "+91 9876543210",
    email: "arun.kumar@example.com",
    pfp: "https://i.pravatar.cc/150?u=a042581f4e29026704d"
  });

  return (
    <AppContext.Provider value={{
      activeRoute, setActiveRoute,
      activeJourney, setActiveJourney,
      activeTicket, setActiveTicket,
      user, setUser
    }}>
      {children}
    </AppContext.Provider>
  );
};
