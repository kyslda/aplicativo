import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import React from 'react';
import { Dimensions, Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { useStore } from '@/context/StoreContext';
import { useColors } from '@/hooks/useColors';
import { Product } from '@/types';

const CARD_GAP = 12;
const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_WIDTH = (SCREEN_WIDTH - 16 * 2 - CARD_GAP) / 2;

const BADGE_LABELS: Record<string, string> = {
  new: 'NOVO',
  sale: 'SALE',
  trending: 'TREND',
  limited: 'LIMIT.',
};

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const colors = useColors();
  const { isInWishlist, toggleWishlist } = useStore();
  const inWishlist = isInWishlist(product.id);

  const handleWishlist = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleWishlist(product.id);
  };

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <Pressable
      style={({ pressed }) => [styles.card, { opacity: pressed ? 0.85 : 1 }]}
      onPress={() => router.push(`/product/${product.id}`)}
    >
      <View style={[styles.imageContainer, { backgroundColor: colors.card }]}>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="cover"
        />
        {product.badge && (
          <View style={[styles.badge, { backgroundColor: colors.foreground }]}>
            <Text style={[styles.badgeText, { color: colors.background }]}>
              {BADGE_LABELS[product.badge]}
            </Text>
          </View>
        )}
        {!product.inStock && (
          <View style={[styles.outOfStock, { backgroundColor: 'rgba(0,0,0,0.55)' }]}>
            <Text style={styles.outOfStockText}>ESGOTADO</Text>
          </View>
        )}
        <Pressable
          style={[styles.wishlistBtn, { backgroundColor: colors.background + 'CC' }]}
          onPress={handleWishlist}
          hitSlop={8}
        >
          <Feather
            name={inWishlist ? 'heart' : 'heart'}
            size={14}
            color={inWishlist ? '#c0392b' : colors.foreground}
          />
        </Pressable>
      </View>
      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.foreground }]} numberOfLines={2}>
          {product.name}
        </Text>
        <View style={styles.priceRow}>
          <Text style={[styles.price, { color: colors.foreground }]}>
            R$ {product.price.toFixed(2).replace('.', ',')}
          </Text>
          {product.originalPrice && (
            <Text style={[styles.originalPrice, { color: colors.mutedForeground }]}>
              R$ {product.originalPrice.toFixed(2).replace('.', ',')}
            </Text>
          )}
        </View>
        <View style={styles.ratingRow}>
          <Feather name="star" size={10} color={colors.mutedForeground} />
          <Text style={[styles.rating, { color: colors.mutedForeground }]}>
            {product.rating.toFixed(1)} ({product.reviews})
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    marginBottom: 20,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 3 / 4,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    top: 8,
    left: 8,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  badgeText: {
    fontSize: 9,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 0.8,
  },
  outOfStock: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outOfStockText: {
    color: '#ffffff',
    fontSize: 11,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 1,
  },
  wishlistBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    paddingTop: 8,
    gap: 3,
  },
  name: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    lineHeight: 16,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  price: {
    fontSize: 13,
    fontFamily: 'Inter_600SemiBold',
  },
  originalPrice: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    textDecorationLine: 'line-through',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  rating: {
    fontSize: 10,
    fontFamily: 'Inter_400Regular',
  },
});
