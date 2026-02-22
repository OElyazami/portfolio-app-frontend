'use client';

import { useState, useEffect, useCallback } from 'react';
import api from '@/lib/api';
import type { ApiResponse } from '@/lib/types';

interface UseApiOptions {
  immediate?: boolean;
}

export function useApi<T>(
  fetcher: () => Promise<ApiResponse<T>>,
  options: UseApiOptions = { immediate: true }
) {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetcher();
      if (response.success) {
        setData(response.content as T);
      } else {
        setError(response.content.message || 'An error occurred');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  }, [fetcher]);

  useEffect(() => {
    if (options.immediate) {
      execute();
    }
  }, []);

  return { data, isLoading, error, refetch: execute };
}

export function useMutation<TInput, TOutput>(
  mutator: (input: TInput) => Promise<ApiResponse<TOutput>>
) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const execute = async (input: TInput): Promise<{ success: boolean; data?: TOutput; error?: string }> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await mutator(input);
      if (response.success) {
        return { success: true, data: response.content as TOutput };
      } else {
        const errMsg = response.content.message || 'An error occurred';
        setError(errMsg);
        return { success: false, error: errMsg };
      }
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : 'An error occurred';
      setError(errMsg);
      return { success: false, error: errMsg };
    } finally {
      setIsLoading(false);
    }
  };

  return { execute, isLoading, error };
}

export { api };
