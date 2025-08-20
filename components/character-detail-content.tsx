'use client';

import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { ArrowLeft, Heart, MapPin, Calendar, Users, Dna } from 'lucide-react';
import { fetchCharacter } from '@/lib/api';
import { useFavorites } from '@/hooks/use-favorites';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import type { Character } from '@/types/api';

interface CharacterDetailContentProps {
  characterId: string;
  initialData?: Character;
}

export default function CharacterDetailContent({ 
  characterId, 
  initialData 
}: CharacterDetailContentProps) {
  const router = useRouter();
  const { isFavorite, toggleFavorite } = useFavorites();

  const {
    data: character,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['character', characterId],
    queryFn: async ({ signal }) => fetchCharacter(characterId, signal),
    initialData,
  });

  const isCharacterFavorite = character ? isFavorite(character.id) : false;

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

  const handleFavoriteToggle = () => {
    if (character) {
      toggleFavorite(character.id);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Button variant="ghost" onClick={() => router.back()} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <div className="aspect-square bg-gray-200 dark:bg-gray-700 animate-pulse rounded-lg" />
          </div>
          
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="h-8 bg-gray-200 dark:bg-gray-700 animate-pulse rounded mb-4" />
              <div className="h-6 w-32 bg-gray-200 dark:bg-gray-700 animate-pulse rounded" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <Card key={i}>
                  <CardContent className="pt-6">
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 animate-pulse rounded mb-2" />
                    <div className="h-6 bg-gray-200 dark:bg-gray-700 animate-pulse rounded" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="text-6xl mb-4">😵</div>
        <h2 className="text-xl font-semibold mb-2">Character not found</h2>
        <p className="text-muted-foreground mb-4">
          The character you're looking for doesn't exist or has been removed.
        </p>
        <Button onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Go back
        </Button>
      </div>
    );
  }

  if (!character) return null;

  return (
    <div className="space-y-6">
      <Button variant="ghost" onClick={() => router.back()}>
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <div className="relative aspect-square overflow-hidden rounded-lg mb-4">
              <Image
                src={character.image}
                alt={character.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
            </div>

            <Button
              onClick={handleFavoriteToggle}
              variant={isCharacterFavorite ? 'default' : 'outline'}
              className="w-full flex items-center gap-2"
            >
              <Heart
                className={cn(
                  'h-4 w-4',
                  isCharacterFavorite && 'fill-current'
                )}
              />
              {isCharacterFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
            </Button>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div>
            <h1 className="text-4xl font-bold mb-4">{character.name}</h1>
            <Badge className={`text-sm ${getStatusColor(character.status)}`}>
              {character.status}
            </Badge>
          </div>

          <Separator />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Dna className="h-5 w-5" />
                  Species & Type
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-medium">{character.species}</p>
                {character.type && (
                  <p className="text-sm text-muted-foreground mt-1">{character.type}</p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Users className="h-5 w-5" />
                  Gender
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-medium">{character.gender}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <MapPin className="h-5 w-5" />
                  Origin
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-medium">{character.origin.name}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <MapPin className="h-5 w-5" />
                  Current Location
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-medium">{character.location.name}</p>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Calendar className="h-5 w-5" />
                  First Appearance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Created: {new Date(character.created).toLocaleDateString()}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Appeared in {character.episode.length} episode{character.episode.length !== 1 ? 's' : ''}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}