import { useState, useEffect, useCallback } from 'react';

export function useHttp(url, method = 'GET') {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendRequest = useCallback(
    async function sendRequest(requestData) {
      setIsLoading(true);
      setError(null);

      try {
        const config = {
          method,
        };

        // Add headers and body for POST/PUT/PATCH requests
        if (method !== 'GET' && method !== 'DELETE') {
          config.headers = {
            'Content-Type': 'application/json',
          };
          if (requestData) {
            config.body = JSON.stringify(requestData);
          }
        }

        const response = await fetch(url, config);

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.message || 'Request failed');
        }

        const resData = await response.json();
        setData(resData);
        return resData;
      } catch (err) {
        setError(err.message || 'Something went wrong');
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [url, method]
  );

  useEffect(() => {
    // Auto-fetch only for GET requests
    if (method === 'GET') {
      sendRequest();
    }
  }, [sendRequest, method]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const resetData = useCallback(() => {
    setData(null);
    setError(null);
  }, []);

  return {
    data,
    isLoading,
    error,
    sendRequest,
    clearError,
    resetData,
  };
}
