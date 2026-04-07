import { useState, useCallback } from 'react';

interface FileValidationOptions {
  allowedTypes?: string[];
  maxSize?: number;
  maxFiles?: number;
}

interface FileUploadState<T extends File | File[] | null> {
  files: T;
  error: string | null;
  isUploading: boolean;
}

interface UseFileUploadReturn<T extends File | File[] | null> {
  files: T;
  error: string | null;
  isUploading: boolean;
  handleFileSelect: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleFileDrop: (event: React.DragEvent<HTMLElement>) => void;
  removeFile: (index?: number) => void;
  clearFiles: () => void;
  setFiles: (files: T) => void;
}

const DEFAULT_OPTIONS: FileValidationOptions = {
  allowedTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  maxSize: 5 * 1024 * 1024, // 5MB
  maxFiles: 5
};

export function useFileUpload<T extends File | File[] | null = File | File[] | null>(
  initialFiles: T,
  options: FileValidationOptions = {}
): UseFileUploadReturn<T> {
  const [state, setState] = useState<FileUploadState<T>>({
    files: initialFiles,
    error: null,
    isUploading: false
  });

  const config = { ...DEFAULT_OPTIONS, ...options };

  const validateFile = useCallback((file: File): string | null => {
    if (config.allowedTypes && !config.allowedTypes.includes(file.type)) {
      return `Tipo de archivo no permitido. Tipos permitidos: ${config.allowedTypes.join(', ')}`;
    }

    if (config.maxSize && file.size > config.maxSize) {
      const maxSizeMB = (config.maxSize / (1024 * 1024)).toFixed(2);
      return `El archivo es demasiado grande. Tamaño máximo: ${maxSizeMB}MB`;
    }

    return null;
  }, [config]);

  const handleFileSelect = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = event.target.files;
    if (!selectedFiles || selectedFiles.length === 0) return;

    setState(prev => ({ ...prev, isUploading: true, error: null }));

    try {
      const filesArray = Array.from(selectedFiles);
      
      for (const file of filesArray) {
        const error = validateFile(file);
        if (error) {
          setState(prev => ({ ...prev, error, isUploading: false }));
          return;
        }
      }

      if (Array.isArray(initialFiles)) {
        const currentFiles = state.files as File[];
        const newFiles = [...currentFiles, ...filesArray];
        
        if (config.maxFiles && newFiles.length > config.maxFiles) {
          setState(prev => ({
            ...prev,
            error: `Máximo ${config.maxFiles} archivos permitidos`,
            isUploading: false
          }));
          return;
        }

        setState(prev => ({
          ...prev,
          files: newFiles.slice(0, config.maxFiles) as T,
          isUploading: false
        }));
      } else {
        setState(prev => ({
          ...prev,
          files: filesArray[0] as T,
          isUploading: false
        }));
      }

      event.target.value = '';
      
    } catch (error) {
      setState(prev => ({
        ...prev,
        error: 'Error al procesar los archivos',
        isUploading: false
      }));
    }
  }, [initialFiles, state.files, config.maxFiles, validateFile]);

  const handleFileDrop = useCallback((event: React.DragEvent<HTMLElement>) => {
    event.preventDefault();
    event.stopPropagation();

    const droppedFiles = event.dataTransfer.files;
    if (!droppedFiles || droppedFiles.length === 0) return;

    const tempEvent = {
      target: { files: droppedFiles }
    } as React.ChangeEvent<HTMLInputElement>;

    handleFileSelect(tempEvent);
  }, [handleFileSelect]);

  const removeFile = useCallback((index?: number) => {
    if (index === undefined) {
      setState(prev => ({ ...prev, files: null as unknown as T }));
    } else {
      const currentFiles = state.files as File[];
      const newFiles = currentFiles.filter((_, i) => i !== index);
      setState(prev => ({ ...prev, files: newFiles as T }));
    }
  }, [state.files]);

  const clearFiles = useCallback(() => {
    setState(prev => ({ ...prev, files: (Array.isArray(initialFiles) ? [] : null) as unknown as T }));
  }, [initialFiles]);

  const setFiles = useCallback((files: T) => {
    setState(prev => ({ ...prev, files }));
  }, []);

  return {
    files: state.files,
    error: state.error,
    isUploading: state.isUploading,
    handleFileSelect,
    handleFileDrop,
    removeFile,
    clearFiles,
    setFiles
  };
}