import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Dimensions,
  FlatList,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useStore } from '@/context/StoreContext';
import { products } from '@/data/products';
import { useColors } from '@/hooks/useColors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const BADGE_LABELS: Record<string, string> = {
  new: 'NOVO',
  sale: 'SALE',
  trending: 'EM ALTA',
  limited: 'EDIÇÃO LIMITADA',
};

export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { addToCart, isInWishlist, toggleWishlist } = useStore();

  const product = products.find(p => p.id === id);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>(product?.colors[0]?.name ?? '');
  const [imageIndex, setImageIndex] = useState(0);

  const topInset = Platform.OS === 'web' ? 67 : insets.top;
  const bottomInset = Platform.OS === 'web' ? 34 : insets.bottom;

  if (!product) {
    return (
      <View style={[styles.notFound, { backgroundColor: colors.background }]}>
        <Text style={[styles.notFoundText, { color: colors.foreground }]}>Produto não encontrado</Text>
        <Pressable onPress={() => router.back()}>
          <Text style={[styles.backLink, { color: colors.mutedForeground }]}>Voltar</Text>
        </Pressable>
      </View>
    );
  }

  const inWishlist = isInWishlist(product.id);
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const handleAddToCart = () => {
    if (!selectedSize) {
      Alert.alert('Selecione um tamanho', 'Por favor escolha um tamanho antes de adicionar ao carrinho.');
      return;
    }
    if (!product.inStock) return;
    addToCart(product, selectedSize, selectedColor);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert('Adicionado!', `${product.name} foi adicionado ao seu carrinho.`, [
      { text: 'Continuar comprando', style: 'cancel' },
      { text: 'Ver carrinho', onPress: () => router.push('/(tabs)/cart') },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.topBar,
          { paddingTop: topInset, backgroundColor: 'transparent' },
        ]}
      >
        <Pressable
          style={[styles.topBarBtn, { backgroundColor: colors.background + 'CC' }]}
          onPress={() => router.back()}
        >
          <Feather name="arrow-left" size={20} color={colors.foreground} />
        </Pressable>
        <Pressable
          style={[styles.topBarBtn, { backgroundColor: colors.background + 'CC' }]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            toggleWishlist(product.id);
          }}
        >
          <Feather
            name="heart"
            size={20}
            color={inWishlist ? '#c0392b' : colors.foreground}
          />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: bottomInset + 90 }}
      >
        <View style={styles.imagesContainer}>
          <FlatList
            data={product.images}
            keyExtractor={(_, i) => i.toString()}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={e => {
              const idx = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
              setImageIndex(idx);
            }}
            renderItem={({ item }) => (
              <Image
                source={{ uri: item }}
                style={[styles.productImage, { backgroundColor: colors.card }]}
                resizeMode="cover"
              />
            )}
          />
          {product.images.length > 1 && (
            <View style={styles.imageDots}>
              {product.images.map((_, i) => (
                <View
                  key={i}
                  style={[
                    styles.imageDot,
                    { backgroundColor: i === imageIndex ? colors.foreground : colors.border },
                  ]}
                />
              ))}
            </View>
          )}
          {product.badge && (
            <View style={[styles.badge, { backgroundColor: colors.foreground }]}>
              <Text style={[styles.badgeText, { color: colors.background }]}>
                {BADGE_LABELS[product.badge]}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.info}>
          <View style={styles.infoHeader}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.category, { color: colors.mutedForeground }]}>
                {product.category.toUpperCase()} · {product.subcategory.toUpperCase()}
              </Text>
              <Text style={[styles.name, { color: colors.foreground }]}>{product.name}</Text>
            </View>
          </View>

          <View style={styles.priceRow}>
            <Text style={[styles.price, { color: colors.foreground }]}>
              R$ {product.price.toFixed(2).replace('.', ',')}
            </Text>
            {product.originalPrice && (
              <Text style={[styles.originalPrice, { color: colors.mutedForeground }]}>
                R$ {product.originalPrice.toFixed(2).replace('.', ',')}
              </Text>
            )}
            {discount && (
              <View style={[styles.discountBadge, { backgroundColor: colors.destructive }]}>
                <Text style={styles.discountText}>-{discount}%</Text>
              </View>
            )}
          </View>

          <View style={styles.ratingRow}>
            {[1, 2, 3, 4, 5].map(star => (
              <Feather
                key={star}
                name="star"
                size={13}
                color={star <= Math.round(product.rating) ? colors.foreground : colors.border}
              />
            ))}
            <Text style={[styles.ratingText, { color: colors.mutedForeground }]}>
              {product.rating.toFixed(1)} ({product.reviews} avaliações)
            </Text>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          {product.colors.length > 1 && (
            <View style={styles.selectorSection}>
              <Text style={[styles.selectorLabel, { color: colors.foreground }]}>
                COR: <Text style={{ fontFamily: 'Inter_400Regular' }}>{selectedColor}</Text>
              </Text>
              <View style={styles.colorsRow}>
                {product.colors.map(c => (
                  <Pressable
                    key={c.name}
                    style={[
                      styles.colorSwatch,
                      { backgroundColor: c.hex, borderColor: selectedColor === c.name ? colors.foreground : colors.border },
                    ]}
                    onPress={() => setSelectedColor(c.name)}
                  />
                ))}
              </View>
            </View>
          )}

          <View style={styles.selectorSection}>
            <Text style={[styles.selectorLabel, { color: colors.foreground }]}>TAMANHO</Text>
            <View style={styles.sizesGrid}>
              {product.sizes.map(size => {
                const active = selectedSize === size;
                return (
                  <Pressable
                    key={size}
                    style={[
                      styles.sizeBtn,
                      {
                        backgroundColor: active ? colors.foreground : 'transparent',
                        borderColor: active ? colors.foreground : colors.border,
                      },
                    ]}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      setSelectedSize(size);
                    }}
                  >
                    <Text
                      style={[
                        styles.sizeBtnText,
                        { color: active ? colors.background : colors.foreground },
                      ]}
                    >
                      {size}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <View style={styles.descriptionSection}>
            <Text style={[styles.descriptionLabel, { color: colors.foreground }]}>DESCRIÇÃO</Text>
            <Text style={[styles.description, { color: colors.mutedForeground }]}>
              {product.description}
            </Text>
          </View>

          {!product.inStock && (
            <View style={[styles.outOfStockBanner, { backgroundColor: colors.muted }]}>
              <Feather name="alert-circle" size={14} color={colors.mutedForeground} />
              <Text style={[styles.outOfStockText, { color: colors.mutedForeground }]}>
                Produto temporariamente indisponível
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      <View
        style={[
          styles.footer,
          {
            backgroundColor: colors.background,
            borderTopColor: colors.border,
            paddingBottom: bottomInset + 12,
          },
        ]}
      >
        <Pressable
          style={({ pressed }) => [
            styles.addToCartBtn,
            {
              backgroundColor: product.inStock ? colors.foreground : colors.muted,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
          onPress={handleAddToCart}
          disabled={!product.inStock}
        >
          <Feather
            name="shopping-bag"
            size={17}
            color={product.inStock ? colors.background : colors.mutedForeground}
          />
          <Text
            style={[
              styles.addToCartText,
              { color: product.inStock ? colors.background : colors.mutedForeground },
            ]}
          >
            {product.inStock ? 'ADICIONAR AO CARRINHO' : 'INDISPONÍVEL'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  notFoundText: { fontSize: 16, fontFamily: 'Inter_500Medium' },
  backLink: { fontSize: 14, fontFamily: 'Inter_400Regular' },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
    zIndex: 10,
  },
  topBarBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagesContainer: {
    position: 'relative',
  },
  productImage: {
    width: SCREEN_WIDTH,
    height: SCREEN_WIDTH * 1.25,
  },
  imageDots: {
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  imageDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  badge: {
    position: 'absolute',
    top: 16,
    right: 16,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  badgeText: {
    fontSize: 9,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 1,
  },
  info: {
    padding: 20,
    gap: 14,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  category: {
    fontSize: 10,
    fontFamily: 'Inter_500Medium',
    letterSpacing: 2,
    marginBottom: 4,
  },
  name: {
    fontSize: 22,
    fontFamily: 'Inter_700Bold',
    lineHeight: 28,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  price: {
    fontSize: 22,
    fontFamily: 'Inter_700Bold',
  },
  originalPrice: {
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    textDecorationLine: 'line-through',
  },
  discountBadge: {
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  discountText: {
    color: '#ffffff',
    fontSize: 11,
    fontFamily: 'Inter_700Bold',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: -6,
  },
  ratingText: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    marginLeft: 4,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
  },
  selectorSection: {
    gap: 10,
  },
  selectorLabel: {
    fontSize: 11,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 1.5,
  },
  colorsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  colorSwatch: {
    width: 28,
    height: 28,
    borderWidth: 2,
  },
  sizesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  sizeBtn: {
    minWidth: 48,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    paddingHorizontal: 12,
  },
  sizeBtnText: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 0.5,
  },
  descriptionSection: {
    gap: 8,
  },
  descriptionLabel: {
    fontSize: 11,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 1.5,
  },
  description: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    lineHeight: 22,
  },
  outOfStockBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
  },
  outOfStockText: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  addToCartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    gap: 10,
  },
  addToCartText: {
    fontSize: 13,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 2,
  },
});
