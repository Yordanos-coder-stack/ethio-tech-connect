import React, { createContext, useContext, useState } from 'react';

interface HeaderFeedbackContextType {
  headerSubtitle: string;
  updateHeaderFeedback: (text: string) => void;
}

const HeaderFeedbackContext = createContext<HeaderFeedbackContextType | undefined>(undefined);

export const HeaderFeedbackProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [headerSubtitle, setHeaderSubtitle] = useState('Welcome back to your tech workspace');

  const updateHeaderFeedback = (text: string) => {
    setHeaderSubtitle(text);
  };

  return (
    <HeaderFeedbackContext.Provider value={{ headerSubtitle, updateHeaderFeedback }}>
      {children}
    </HeaderFeedbackContext.Provider>
  );
};

export const useHeaderFeedback = () => {
  const context = useContext(HeaderFeedbackContext);
  if (context === undefined) {
    throw new Error('useHeaderFeedback must be used within a HeaderFeedbackProvider');
  }
  return context;
};