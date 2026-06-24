import { useEffect, useMemo, useState } from 'react';

const storageKey = 'hoopers.favoriteTeams';

export default function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useState(() => {
    const stored = localStorage.getItem(storageKey);
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  const api = useMemo(
    () => ({
      favoriteIds,
      isFavorite: (id) => favoriteIds.includes(Number(id)),
      toggleFavorite: (id) => {
        const numericId = Number(id);
        setFavoriteIds((current) =>
          current.includes(numericId)
            ? current.filter((favoriteId) => favoriteId !== numericId)
            : [...current, numericId],
        );
      },
    }),
    [favoriteIds],
  );

  return api;
}
