'use client';

import { Search, Filter, SortAsc, SortDesc, Heart, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface SearchFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  status: string;
  onStatusChange: (value: string) => void;
  sort: string;
  onSortChange: (value: string) => void;
  showFavorites: boolean;
  onShowFavoritesChange: (value: boolean) => void;
  onClear: () => void;
  resultsCount: number;
}

export default function SearchFilters({
  search,
  onSearchChange,
  status,
  onStatusChange,
  sort,
  onSortChange,
  showFavorites,
  onShowFavoritesChange,
  onClear,
  resultsCount,
}: SearchFiltersProps) {
  const hasActiveFilters = search || status !== 'all' || sort !== 'az' || showFavorites;

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search characters by name..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
          aria-label="Search characters"
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <Select value={status} onValueChange={onStatusChange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="alive">Alive</SelectItem>
              <SelectItem value="dead">Dead</SelectItem>
              <SelectItem value="unknown">Unknown</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => onSortChange(sort === 'az' ? 'za' : 'az')}
          className="flex items-center gap-2"
        >
          {sort === 'az' ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />}
          {sort === 'az' ? 'A-Z' : 'Z-A'}
        </Button>

        <Button
          variant={showFavorites ? 'default' : 'outline'}
          size="sm"
          onClick={() => onShowFavoritesChange(!showFavorites)}
          className="flex items-center gap-2"
        >
          <Heart className={cn('h-4 w-4', showFavorites && 'fill-current')} />
          Favorites
        </Button>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClear}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4 mr-1" />
            Clear
          </Button>
        )}
      </div>

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>{resultsCount} character{resultsCount !== 1 ? 's' : ''} found</span>
        
        {hasActiveFilters && (
          <div className="flex items-center gap-2">
            <span>Active filters:</span>
            <div className="flex gap-1">
              {search && <Badge variant="secondary">"{search}"</Badge>}
              {status !== 'all' && <Badge variant="secondary">{status}</Badge>}
              {sort === 'za' && <Badge variant="secondary">Z-A</Badge>}
              {showFavorites && <Badge variant="secondary">♥ Favorites</Badge>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}