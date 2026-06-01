import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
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
import { ProductCard } from '@/components/ProductCard';
import { Product } from '@/types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const HERO_SLIDES = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=1200&q=85',
    label: 'NOVA COLEÇÃO',
    title: 'Inverno\nEscuro',
    cta: 'Explorar',
    category: 'women',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1200&q=85',
    label: 'MASCULINO',
    title: 'Essenciais\nMonocromáticos',
    cta: 'Ver Coleção',
    category: 'men',
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=1200&q=85',
    label: 'ACESSÓRIOS',
    title: 'Detalhes\nque Definem',
    cta: 'Descobrir',
    category: 'accessories',
  },
];

const CATEGORY_PILLS = [
  { id: 'women', label: 'Feminino' },
  { id: 'men', label: 'Masculino' },
  { id: 'accessories', label: 'Acessórios' },
  { id: 'jewelry', label: 'Joias' },
  { id: 'shoes', label: 'Calçados' },
];

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { cartCount } = useStore();
  const [heroIndex, setHeroIndex] = useState(0);
  const heroRef = useRef<FlatList>(null);

  const topInset = Platform.OS === 'web' ? 67 : insets.top;
  const trending = products.filter(p => p.badge === 'trending');
  const newArrivals = products.filter(p => p.badge === 'new');

  const renderHeroItem = ({ item }: { item: typeof HERO_SLIDES[0] }) => (
    <Pressable
      style={styles.heroSlide}
      onPress={() => router.push({ pathname: '/(tabs)/shop', params: { category: item.category } })}
    >
      <Image source={{ uri: item.image }} style={styles.heroImage} resizeMode="cover" />
      <View style={styles.heroOverlay} />
      <View style={styles.heroContent}>
        <Text style={styles.heroLabel}>{item.label}</Text>
        <Text style={styles.heroTitle}>{item.title}</Text>
        <View style={styles.heroCta}>
          <Text style={styles.heroCtaText}>{item.cta}</Text>
          <Feather name="arrow-right" size={14} color="#ffffff" />
        </View>
      </View>
    </Pressable>
  );

  const renderProduct = ({ item }: { item: Product }) => (
    <ProductCard product={item} />
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.header,
          { paddingTop: topInset + 8, backgroundColor: colors.background, borderBottomColor: colors.border },
        ]}
      >
        <Text style={[styles.logo, { color: colors.foreground }]}>OBSIDIAN</Text>
        <View style={styles.headerActions}>
          <Pressable
            style={styles.headerBtn}
            onPress={() => router.push('/(tabs)/shop')}
          >
            <Feather name="search" size={20} color={colors.foreground} />
          </Pressable>
          <Pressable
            style={styles.headerBtn}
            onPress={() => router.push('/(tabs)/cart')}
          >
            <Feather name="shopping-bag" size={20} color={colors.foreground} />
            {cartCount > 0 && (
              <View style={[styles.cartBadge, { backgroundColor: colors.foreground }]}>
                <Text style={[styles.cartBadgeText, { color: colors.background }]}>
                  {cartCount > 9 ? '9+' : cartCount}
                </Text>
              </View>
            )}
          </Pressable>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: Platform.OS === 'web' ? 100 : 100 }}
      >
        <View style={styles.heroContainer}>
          <FlatList
            ref={heroRef}
            data={HERO_SLIDES}
            renderItem={renderHeroItem}
            keyExtractor={item => item.id}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={e => {
              const idx = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
              setHeroIndex(idx);
            }}
          />
          <View style={styles.heroDots}>
            {HERO_SLIDES.map((_, i) => (
              <View
                key={i}
                style={[
                  styles.heroDot,
                  { backgroundColor: i === heroIndex ? '#ffffff' : 'rgba(255,255,255,0.4)' },
                ]}
              />
            ))}
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[styles.pillsContainer, { borderBottomColor: colors.border }]}
        >
          {CATEGORY_PILLS.map(cat => (
            <Pressable
              key={cat.id}
              style={({ pressed }) => [
                styles.pill,
                { borderColor: colors.border, opacity: pressed ? 0.6 : 1 },
              ]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                router.push({ pathname: '/(tabs)/shop', params: { category: cat.id } });
              }}
            >
              <Text style={[styles.pillText, { color: colors.foreground }]}>{cat.label}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={[styles.section, { borderTopColor: colors.border }]}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>TENDÊNCIAS</Text>
            <Pressable onPress={() => router.push('/(tabs)/shop')}>
              <Text style={[styles.seeAll, { color: colors.mutedForeground }]}>ver tudo</Text>
            </Pressable>
          </View>
          <FlatList
            data={trending}
            renderItem={renderProduct}
            keyExtractor={item => item.id}
            numColumns={2}
            columnWrapperStyle={styles.productRow}
            scrollEnabled={false}
          />
        </View>

        {newArrivals.length > 0 && (
          <View style={[styles.section, { borderTopColor: colors.border }]}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.foreground }]}>NOVIDADES</Text>
              <Pressable onPress={() => router.push('/(tabs)/shop')}>
                <Text style={[styles.seeAll, { color: colors.mutedForeground }]}>ver tudo</Text>
              </Pressable>
            </View>
            <FlatList
              data={newArrivals}
              renderItem={renderProduct}
              keyExtractor={item => item.id}
              numColumns={2}
              columnWrapperStyle={styles.productRow}
              scrollEnabled={false}
            />
          </View>
        )}

        <View style={[styles.editorialBanner, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.editorialLabel, { color: colors.mutedForeground }]}>MANIFESTO</Text>
          <Text style={[styles.editorialTitle, { color: colors.foreground }]}>
            O preto não é uma ausência de cor. É uma declaração.
          </Text>
          <Pressable
            style={[styles.editorialBtn, { borderColor: colors.foreground }]}
            onPress={() => router.push('/(tabs)/shop')}
          >
            <Text style={[styles.editorialBtnText, { color: colors.foreground }]}>EXPLORAR COLEÇÃO</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    zIndex: 10,
  },
  logo: {
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 4,
  },
  headerActions: { flexDirection: 'row', gap: 4 },
  headerBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  cartBadgeText: {
    fontSize: 9,
    fontFamily: 'Inter_700Bold',
  },
  heroContainer: {
    width: SCREEN_WIDTH,
    height: SCREEN_WIDTH * 1.15,
    position: 'relative',
  },
  heroSlide: {
    width: SCREEN_WIDTH,
    height: SCREEN_WIDTH * 1.15,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.38)',
  },
  heroContent: {
    position: 'absolute',
    bottom: 40,
    left: 24,
    right: 24,
  },
  heroLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 3,
    marginBottom: 8,
  },
  heroTitle: {
    color: '#ffffff',
    fontSize: 38,
    fontFamily: 'Inter_700Bold',
    lineHeight: 44,
    marginBottom: 16,
  },
  heroCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  heroCtaText: {
    color: '#ffffff',
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
    letterSpacing: 1,
  },
  heroDots: {
    position: 'absolute',
    bottom: 16,
    right: 24,
    flexDirection: 'row',
    gap: 5,
  },
  heroDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  pillsContainer: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderWidth: 1,
  },
  pillText: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    letterSpacing: 0.5,
  },
  section: {
    paddingHorizontal: 16,
    paddingTop: 24,
    borderTopWidth: StyleSheet.hairlineWidth,
    marginTop: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 2,
  },
  seeAll: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    letterSpacing: 0.5,
  },
  productRow: {
    justifyContent: 'space-between',
  },
  editorialBanner: {
    margin: 16,
    marginTop: 24,
    padding: 28,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'flex-start',
    gap: 12,
  },
  editorialLabel: {
    fontSize: 9,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 3,
  },
  editorialTitle: {
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
    lineHeight: 28,
  },
  editorialBtn: {
    marginTop: 4,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderWidth: 1,
  },
  editorialBtnText: {
    fontSize: 11,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 2,
  },
});
