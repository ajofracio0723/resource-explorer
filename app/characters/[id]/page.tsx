import { fetchCharacter, fetchCharacters } from '@/lib/api';
import CharacterDetailContent from '@/components/character-detail-content';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  const allCharacters: { id: string }[] = [];
  let page = 1;
  let hasNextPage = true;

  try {
    while (hasNextPage) {
      const response = await fetchCharacters({ page });
      
      // Add character IDs to the array
      allCharacters.push(
        ...response.results.map((character) => ({
          id: character.id.toString(),
        }))
      );

      // Check if there's a next page
      hasNextPage = response.info.next !== null;
      page++;
    }
  } catch (error) {
    console.error('Error fetching characters for static generation:', error);
    // Return empty array if there's an error
    return [];
  }

  return allCharacters;
}

interface CharacterDetailProps {
  params: {
    id: string;
  };
}

export default async function CharacterDetail({ params }: CharacterDetailProps) {
  let initialData;
  
  try {
    initialData = await fetchCharacter(params.id);
  } catch (error) {
    console.error('Error fetching character:', error);
    notFound();
  }

  return (
    <>
      <CharacterDetailContent 
        characterId={params.id} 
        initialData={initialData}
      />
    </>
  );
}