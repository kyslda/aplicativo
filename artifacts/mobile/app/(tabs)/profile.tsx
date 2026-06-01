import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import React from 'react';
import {
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ProductCard } from '@/components/ProductCard';
import { useStore } from '@/context/StoreContext';
import { products } from '@/data/products';
import { useColors } from '@/hooks/useColors';
import { Product } from '@/types';

const MENU_ITEMS = [
  { icon: 'package' as const, label: 'Meus Pedidos', sub: 'Acompanhe seus pedidos' },
  { icon: 'map-pin' as const, label: 'Endereços', sub: 'Gerenciar endereços de entrega' },
  { icon: 'credit-card' as const, label: 'Pagamentos', sub: 'Cartões e métodos de pagamento' },
  { icon: 'bell' as const, label: 'Notificações', sub: 'Preferências de notificação' },
  { icon: 'help-circle' as const, label: 'Suporte', sub: 'Central de ajuda' },
];

export default function ProfileScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { wishlist, cartTotal } = useStore();
  const topInset = Platform.OS === 'web' ? 67 : insets.top;

  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  const renderWishlistItem = ({ item }: { item: Product }) => <ProductCard product={item} />;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View
        style={[
          styles.header,
          {
            paddingTop: topInset + 8,
            backgroundColor: colors.background,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>CONTA</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: Platform.OS === 'web' ? 100 : 100 }}
      >
        <View style={[styles.profileCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.avatar, { backgroundColor: colors.muted }]}>
            <Feather name="user" size={28} color={colors.mutedForeground} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.userName, { color: colors.foreground }]}>Bem-vindo</Text>
            <Text style={[styles.userSub, { color: colors.mutedForeground }]}>
              Faça login para acessar sua conta
            </Text>
          </View>
          <Pressable style={[styles.loginBtn, { borderColor: colors.foreground }]}>
            <Text style={[styles.loginBtnText, { color: colors.foreground }]}>ENTRAR</Text>
          </Pressable>
        </View>

        {wishlistProducts.length > 0 && (
          <View style={[styles.section, { borderTopColor: colors.border }]}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
                LISTA DE DESEJOS
              </Text>
              <Text style={[styles.sectionCount, { color: colors.mutedForeground }]}>
                {wishlistProducts.length} {wishlistProducts.length === 1 ? 'item' : 'itens'}
              </Text>
            </View>
            <FlatList
              data={wishlistProducts}
              renderItem={renderWishlistItem}
              keyExtractor={item => item.id}
              numColumns={2}
              columnWrapperStyle={styles.productRow}
              scrollEnabled={false}
            />
          </View>
        )}

        {wishlistProducts.length === 0 && (
          <View style={[styles.emptyWishlist, { borderColor: colors.border }]}>
            <Feather name="heart" size={28} color={colors.mutedForeground} />
            <Text style={[styles.emptyWishlistText, { color: colors.mutedForeground }]}>
              Sua lista de desejos está vazia
            </Text>
            <Pressable
              style={[styles.shopLink, { borderColor: colors.border }]}
              onPress={() => router.push('/(tabs)/shop')}
            >
              <Text style={[styles.shopLinkText, { color: colors.foreground }]}>
                EXPLORAR PRODUTOS
              </Text>
            </Pressable>
          </View>
        )}

        <View style={[styles.menuSection, { borderTopColor: colors.border }]}>
          {MENU_ITEMS.map((item, idx) => (
            <Pressable
              key={item.label}
              style={({ pressed }) => [
                styles.menuItem,
                {
                  borderBottomColor: colors.border,
                  backgroundColor: pressed ? colors.muted : 'transparent',
                  borderBottomWidth: idx < MENU_ITEMS.length - 1 ? StyleSheet.hairlineWidth : 0,
                },
              ]}
              onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
            >
              <View style={[styles.menuIcon, { backgroundColor: colors.muted }]}>
                <Feather name={item.icon} size={16} color={colors.foreground} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.menuLabel, { color: colors.foreground }]}>{item.label}</Text>
                <Text style={[styles.menuSub, { color: colors.mutedForeground }]}>{item.sub}</Text>
              </View>
              <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
            </Pressable>
          ))}
        </View>

        <View style={[styles.footerNote, { borderTopColor: colors.border }]}>
          <Text style={[styles.footerText, { color: colors.mutedForeground }]}>
            OBSIDIAN · Premium Fashion Store
          </Text>
          <Text style={[styles.footerVersion, { color: colors.mutedForeground }]}>
            v1.0.0
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerTitle: {
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 3,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    padding: 16,
    borderWidth: StyleSheet.hairlineWidth,
    gap: 14,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userName: {
    fontSize: 15,
    fontFamily: 'Inter_600SemiBold',
  },
  userSub: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    marginTop: 2,
  },
  loginBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
  },
  loginBtnText: {
    fontSize: 10,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 1.5,
  },
  section: {
    paddingHorizontal: 16,
    paddingTop: 20,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 11,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 2,
  },
  sectionCount: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
  },
  productRow: {
    justifyContent: 'space-between',
  },
  emptyWishlist: {
    margin: 16,
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    borderWidth: StyleSheet.hairlineWidth,
  },
  emptyWishlistText: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
  },
  shopLink: {
    paddingHorizontal: 20,
    paddingVertical: 9,
    borderWidth: 1,
    marginTop: 4,
  },
  shopLinkText: {
    fontSize: 10,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 2,
  },
  menuSection: {
    marginTop: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 14,
  },
  menuIcon: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
  },
  menuSub: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    marginTop: 1,
  },
  footerNote: {
    marginTop: 24,
    paddingTop: 24,
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 10,
    fontFamily: 'Inter_500Medium',
    letterSpacing: 1.5,
  },
  footerVersion: {
    fontSize: 10,
    fontFamily: 'Inter_400Regular',
  },
});
