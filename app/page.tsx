'use client';

import { useQuery } from '@tanstack/react-query';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState, useMemo, useRef } from 'react';
import { fetchCharacters } from '@/lib/api';
import { useDebounce } from '@/hooks/use-debounce';
import { useFavorites } from '@/hooks/use-favorites';
import CharacterCard from '@/components/character-card';
import CharacterSkeleton from '@/components/character-skeleton';
import SearchFilters from '@/components/search-filters';
import Pagination from '@/components/pagination';
import { Button } from '@/components/ui/button';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { Character } from '@/types/api';

export default function Home() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const abortControllerRef = useRef<AbortController | null>(null);
  const { favorites } = useFavorites();
  
  // URL state management
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [status, setStatus] = useState(searchParams.get('status') || 'all');
  const [sort, setSort] = useState(searchParams.get('sort') || 'az');
  const [showFavorites, setShowFavorites] = useState(searchParams.get('favorites') === 'true');
  const [page, setPage] = useState(Number(searchParams.get('page')) || 1);

  const debouncedSearch = useDebounce(search, 400);

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    
    if (debouncedSearch) params.set('q', debouncedSearch);
    if (status !== 'all') params.set('status', status);
    if (sort !== 'az') params.set('sort', sort);
    if (showFavorites) params.set('favorites', 'true');
    if (page > 1) params.set('page', page.toString());

    const url = params.toString() ? `/?${params}` : '/';
    router.replace(url, { scroll: false });
  }, [debouncedSearch, status, sort, showFavorites, page, router]);

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, status, sort, showFavorites]);

  // Cancel previous request when new one starts
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [debouncedSearch, status, page]);

  const {
    data,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['characters', debouncedSearch, status, page],
    queryFn: async () => {
      // Cancel previous request
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      // Create new abort controller
      abortControllerRef.current = new AbortController();

      return fetchCharacters({
        page,
        name: debouncedSearch,
        status: status === 'all' ? undefined : status,
        signal: abortControllerRef.current.signal,
      });
    },
    enabled: !showFavorites, // Don't fetch if showing favorites only
  });

  // Filter and sort characters
  const processedCharacters = useMemo(() => {
    let characters: Character[] = [];

    if (showFavorites) {
      // When showing favorites, we need to get all favorite characters
      // For simplicity, we'll just filter the current results
      // In a real app, you might want to fetch all favorite characters
      characters = data?.results.filter(char => favorites.includes(char.id)) || [];
    } else {
      characters = data?.results || [];
    }

    // Apply sorting
    if (sort === 'za') {
      characters = [...characters].sort((a, b) => b.name.localeCompare(a.name));
    } else {
      characters = [...characters].sort((a, b) => a.name.localeCompare(b.name));
    }

    return characters;
  }, [data?.results, favorites, showFavorites, sort]);

  const totalPages = showFavorites ? 1 : (data?.info.pages || 1);
  const totalCount = showFavorites ? processedCharacters.length : (data?.info.count || 0);

  const handleClearFilters = () => {
    setSearch('');
    setStatus('all');
    setSort('az');
    setShowFavorites(false);
    setPage(1);
  };

  if (error && !showFavorites) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <AlertCircle className="h-12 w-12 text-destructive mb-4" />
        <h2 className="text-xl font-semibold mb-2">Something went wrong</h2>
        <p className="text-muted-foreground mb-4 text-center max-w-md">
          We couldn't load the characters. Please check your connection and try again.
        </p>
        <Button onClick={() => refetch()} className="flex items-center gap-2">
          <RefreshCw className="h-4 w-4" />
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Rick & Morty Characters</h1>
        <p className="text-muted-foreground">
          Explore the multiverse and discover your favorite characters
        </p>
      </div>

      <SearchFilters
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={setStatus}
        sort={sort}
        onSortChange={setSort}
        showFavorites={showFavorites}
        onShowFavoritesChange={setShowFavorites}
        onClear={handleClearFilters}
        resultsCount={totalCount}
      />

      {isLoading && !showFavorites ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <CharacterSkeleton key={i} />
          ))}
        </div>
      ) : processedCharacters.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12">
          <div className="text-6xl mb-4">👽</div>
          <h2 className="text-xl font-semibold mb-2">No characters found</h2>
          <p className="text-muted-foreground text-center max-w-md mb-4">
            {showFavorites
              ? "You haven't added any characters to your favorites yet."
              : "Try adjusting your search terms or filters to find what you're looking for."}
          </p>
          {(search || status !== 'all' || showFavorites) && (
            <Button variant="outline" onClick={handleClearFilters}>
              Clear all filters
            </Button>
          )}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {processedCharacters.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>

          {!showFavorites && (
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
              isLoading={isLoading}
            />
          )}
        </>
      )}
    </div>
  );
}