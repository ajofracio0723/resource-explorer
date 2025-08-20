'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { Character } from '@/types/api';
import { useFavorites } from '@/hooks/use-favorites';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface CharacterCardProps {
  character: Character;
}

export default function CharacterCard({ character }: CharacterCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const isCharacterFavorite = isFavorite(character.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(character.id);
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'alive':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'dead':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  return (
    <Link href={`/characters/${character.id}`}>
      <Card className="group hover:shadow-lg transition-all duration-200 hover:scale-[1.02] cursor-pointer relative">
        <div className="relative">
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-2 right-2 z-10 h-8 w-8 p-0 bg-white/80 backdrop-blur-sm hover:bg-white/90 dark:bg-black/80 dark:hover:bg-black/90"
            onClick={handleFavoriteClick}
            aria-label={isCharacterFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart
              className={cn(
                'h-4 w-4 transition-colors',
                isCharacterFavorite
                  ? 'fill-red-500 text-red-500'
                  : 'text-gray-600 dark:text-gray-400 group-hover:text-red-500'
              )}
            />
          </Button>
          
          <div className="relative h-64 overflow-hidden rounded-t-lg">
            <Image
              src={character.image}
              alt={character.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-200"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        </div>

        <CardContent className="p-4">
          <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-1">
            {character.name}
          </h3>
          
          <div className="space-y-2">
            <Badge className={getStatusColor(character.status)}>
              {character.status}
            </Badge>
            
            <p className="text-sm text-muted-foreground line-clamp-1">
              {character.species}
            </p>
            
            <p className="text-sm text-muted-foreground line-clamp-1">
              {character.location.name}
            </p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}