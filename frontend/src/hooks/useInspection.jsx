import { createContext, useContext, useState } from 'react';

const InspectionContext = createContext(null);

export function InspectionProvider({ children }) {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [latestResult, setLatestResult] = useState(null);
  const [lastError, setLastError] = useState(null);

  const selectImage = (file) => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    if (!file) {
      setUploadedFile(null);
      setPreviewUrl(null);
      setLastError(null);
      return;
    }
    setUploadedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setLastError(null);
    setLatestResult(null);
  };

  const clearInspection = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setUploadedFile(null);
    setPreviewUrl(null);
    setLatestResult(null);
    setLastError(null);
  };

  return (
    <InspectionContext.Provider
      value={{
        uploadedFile,
        previewUrl,
        latestResult,
        lastError,
        setLatestResult,
        setLastError,
        selectImage,
        clearInspection,
      }}
    >
      {children}
    </InspectionContext.Provider>
  );
}

export function useInspection() {
  const ctx = useContext(InspectionContext);
  if (!ctx) {
    throw new Error('useInspection must be used within an InspectionProvider');
  }
  return ctx;
}
