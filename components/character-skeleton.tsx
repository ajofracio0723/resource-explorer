import { Card, CardContent } from '@/components/ui/card';

export default function CharacterSkeleton() {
  return (
    <Card>
      <div className="relative h-64 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-t-lg" />
      
      <CardContent className="p-4">
        <div className="h-6 bg-gray-200 dark:bg-gray-700 animate-pulse rounded mb-2" />
        
        <div className="space-y-2">
          <div className="h-6 w-16 bg-gray-200 dark:bg-gray-700 animate-pulse rounded" />
          <div className="h-4 bg-gray-200 dark:bg-gray-700 animate-pulse rounded" />
          <div className="h-4 bg-gray-200 dark:bg-gray-700 animate-pulse rounded" />
        </div>
      </CardContent>
    </Card>
  );
}