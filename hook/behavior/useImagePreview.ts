import { useState, useEffect, useCallback } from 'react';

interface UseImagePreviewReturn {
  previewUrls: string[];
  createPreview: (file: File) => string;
  createPreviews: (files: File[]) => string[];
  clearPreviews: () => void;
  removePreview: (index: number) => void;
  handleFilesChange: (files: File[]) => void;
}

export function useImagePreview(initialFiles?: File[]): UseImagePreviewReturn {
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);

  const createPreview = useCallback((file: File): string => {
    return URL.createObjectURL(file);
  }, []);

  const createPreviews = useCallback((files: File[]): string[] => {
    return files.map(file => URL.createObjectURL(file));
  }, []);

  const clearPreviews = useCallback(() => {
    previewUrls.forEach(url => URL.revokeObjectURL(url));
    setPreviewUrls([]);
  }, [previewUrls]);

  const removePreview = useCallback((index: number) => {
    setPreviewUrls(prev => {
      const newUrls = [...prev];
      URL.revokeObjectURL(newUrls[index]);
      newUrls.splice(index, 1);
      return newUrls;
    });
  }, []);

  useEffect(() => {
    if (initialFiles && initialFiles.length > 0) {
      const urls = createPreviews(initialFiles);
      setPreviewUrls(urls);
    }

    return () => {
      previewUrls.forEach(url => URL.revokeObjectURL(url));
    };
  }, []);

  const updatePreviews = useCallback((files: File[]) => {
    clearPreviews();
    
    if (files.length > 0) {
      const urls = createPreviews(files);
      setPreviewUrls(urls);
    }
  }, [clearPreviews, createPreviews]);

  const handleFilesChange = useCallback((files: File[]) => {
    updatePreviews(files);
  }, [updatePreviews]);

  return {
    previewUrls,
    createPreview,
    createPreviews,
    clearPreviews,
    removePreview,
    handleFilesChange 
  };
}