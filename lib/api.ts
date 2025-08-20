import { ApiResponse, Character } from '@/types/api';

const BASE_URL = 'https://rickandmortyapi.com/api';

export async function fetchCharacters(params: {
  page?: number;
  name?: string;
  status?: string;
  signal?: AbortSignal;
}): Promise<ApiResponse<Character>> {
  const searchParams = new URLSearchParams();
  
  if (params.page && params.page > 1) {
    searchParams.set('page', params.page.toString());
  }
  
  if (params.name?.trim()) {
    searchParams.set('name', params.name.trim());
  }
  
  if (params.status && params.status !== 'all') {
    searchParams.set('status', params.status);
  }

  const url = `${BASE_URL}/character?${searchParams}`;
  
  const response = await fetch(url, {
    signal: params.signal,
  });

  if (!response.ok) {
    if (response.status === 404) {
      // API returns 404 when no characters match the search
      return {
        info: { count: 0, pages: 0, next: null, prev: null },
        results: [],
      };
    }
    throw new Error(`Failed to fetch characters: ${response.status}`);
  }

  return response.json();
}

export async function fetchCharacter(id: string, signal?: AbortSignal): Promise<Character> {
  const url = `${BASE_URL}/character/${id}`;
  
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Failed to fetch character: ${response.status}`);
  }

  return response.json();
}