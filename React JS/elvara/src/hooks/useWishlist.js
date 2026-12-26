import { useState, useCallback } from 'react';

/**
 * Custom hook managing wishlist state for ÉLVARA.
 * Stores an array of wishlisted product IDs in React state.
 */
export function useWishlist(initialIds = []) {
  const [wishlistIds, setWishlistIds] = useState(initialIds);

  const toggleWishlist = useCallback((productId) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const removeFromWishlist = useCallback((productId) => {
    setWishlistIds((prev) => prev.filter((id) => id !== productId));
  }, []);

  const isWishlisted = useCallback(
    (productId) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  return {
    wishlistIds,
    wishlistCount: wishlistIds.length,
    toggleWishlist,
    removeFromWishlist,
    isWishlisted,
  };
}
