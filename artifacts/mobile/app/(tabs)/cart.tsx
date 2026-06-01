import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import React from 'react';
import {
  Alert,
  FlatList,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useStore } from '@/context/StoreContext';
import { useColors } from '@/hooks/useColors';
import { CartItem } from '@/types';

export default function CartScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { cartItems, removeFromCart, updateQuantity, clearCart, cartTotal } = useStore();
  const topInset = Platform.OS === 'web' ? 67 : insets.top;
  const bottomInset = Platform.OS === 'web' ? 34 : insets.bottom;

  const shipping = cartTotal >= 500 ? 0 : 39.9;
  const total = cartTotal + shipping;

  const handleClear = () => {
    Alert.alert('Limpar carrinho', 'Remover todos os itens?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Limpar',
        style: 'destructive',
        onPress: () => {
          clearCart();
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        },
      },
    ]);
  };

  const renderItem = ({ item }: { item: CartItem }) => (
    <View style={[styles.item, { borderBottomColor: colors.border }]}>
      <Pressable onPress={() => router.push(`/product/${item.product.id}`)}>
        <Image
          source={{ uri: item.product.image }}
          style={[styles.itemImage, { backgroundColor: colors.card }]}
          resizeMode="cover"
        />
      </Pressable>
      <View style={styles.itemInfo}>
        <Text style={[styles.itemName, { color: colors.foreground }]} numberOfLines={2}>
          {item.product.name}
        </Text>
        <Text style={[styles.itemMeta, { color: colors.mutedForeground }]}>
          {item.size} · {item.color}
        </Text>
        <Text style={[styles.itemPrice, { color: colors.foreground }]}>
          R$ {item.product.price.toFixed(2).replace('.', ',')}
        </Text>
        <View style={styles.qtyRow}>
          <Pressable
            style={[styles.qtyBtn, { borderColor: colors.border }]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              updateQuantity(item.product.id, item.size, item.color, item.quantity - 1);
            }}
          >
            <Feather name="minus" size={13} color={colors.foreground} />
          </Pressable>
          <Text style={[styles.qtyText, { color: colors.foreground }]}>{item.quantity}</Text>
          <Pressable
            style={[styles.qtyBtn, { borderColor: colors.border }]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              updateQuantity(item.product.id, item.size, item.color, item.quantity + 1);
            }}
          >
            <Feather name="plus" size={13} color={colors.foreground} />
          </Pressable>
        </View>
      </View>
      <Pressable
        style={styles.removeBtn}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          removeFromCart(item.product.id, item.size, item.color);
        }}
      >
        <Feather name="x" size={16} color={colors.mutedForeground} />
      </Pressable>
    </View>
  );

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
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>CARRINHO</Text>
        {cartItems.length > 0 && (
          <Pressable onPress={handleClear}>
            <Text style={[styles.clearText, { color: colors.mutedForeground }]}>Limpar</Text>
          </Pressable>
        )}
      </View>

      {cartItems.length === 0 ? (
        <View style={styles.empty}>
          <Feather name="shopping-bag" size={48} color={colors.mutedForeground} />
          <Text style={[styles.emptyTitle, { color: colors.foreground }]}>Seu carrinho está vazio</Text>
          <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
            Explore nossa coleção e adicione itens
          </Text>
          <Pressable
            style={[styles.shopBtn, { backgroundColor: colors.foreground }]}
            onPress={() => router.push('/(tabs)/shop')}
          >
            <Text style={[styles.shopBtnText, { color: colors.background }]}>IR À LOJA</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <FlatList
            data={cartItems}
            renderItem={renderItem}
            keyExtractor={item => `${item.product.id}-${item.size}-${item.color}`}
            contentContainerStyle={{ paddingBottom: 220 }}
            showsVerticalScrollIndicator={false}
          />
          <View
            style={[
              styles.summary,
              {
                backgroundColor: colors.background,
                borderTopColor: colors.border,
                paddingBottom: bottomInset + 16,
              },
            ]}
          >
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: colors.mutedForeground }]}>Subtotal</Text>
              <Text style={[styles.summaryValue, { color: colors.foreground }]}>
                R$ {cartTotal.toFixed(2).replace('.', ',')}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: colors.mutedForeground }]}>Frete</Text>
              <Text style={[styles.summaryValue, { color: shipping === 0 ? '#27ae60' : colors.foreground }]}>
                {shipping === 0 ? 'GRÁTIS' : `R$ ${shipping.toFixed(2).replace('.', ',')}`}
              </Text>
            </View>
            {shipping > 0 && (
              <Text style={[styles.freeShippingNote, { color: colors.mutedForeground }]}>
                Frete grátis em compras acima de R$ 500
              </Text>
            )}
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <View style={styles.summaryRow}>
              <Text style={[styles.totalLabel, { color: colors.foreground }]}>Total</Text>
              <Text style={[styles.totalValue, { color: colors.foreground }]}>
                R$ {total.toFixed(2).replace('.', ',')}
              </Text>
            </View>
            <Pressable
              style={[styles.checkoutBtn, { backgroundColor: colors.foreground }]}
              onPress={() => {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                Alert.alert('Pedido realizado!', 'Obrigado pela sua compra. Em breve entraremos em contato.', [
                  { text: 'OK', onPress: clearCart },
                ]);
              }}
            >
              <Text style={[styles.checkoutBtnText, { color: colors.background }]}>
                FINALIZAR PEDIDO
              </Text>
              <Feather name="arrow-right" size={16} color={colors.background} />
            </Pressable>
          </View>
        </>
      )}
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
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerTitle: {
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 3,
  },
  clearText: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
  },
  item: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 12,
  },
  itemImage: {
    width: 84,
    height: 112,
  },
  itemInfo: {
    flex: 1,
    gap: 5,
  },
  itemName: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
    lineHeight: 18,
  },
  itemMeta: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    letterSpacing: 0.3,
  },
  itemPrice: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    marginTop: 2,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 4,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    minWidth: 20,
    textAlign: 'center',
  },
  removeBtn: {
    padding: 4,
    alignSelf: 'flex-start',
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    marginTop: 8,
  },
  emptyText: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
    lineHeight: 20,
  },
  shopBtn: {
    marginTop: 12,
    paddingHorizontal: 28,
    paddingVertical: 13,
  },
  shopBtnText: {
    fontSize: 12,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 2,
  },
  summary: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingTop: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
  },
  summaryValue: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
  },
  freeShippingNote: {
    fontSize: 10,
    fontFamily: 'Inter_400Regular',
    textAlign: 'right',
    marginTop: -4,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginVertical: 4,
  },
  totalLabel: {
    fontSize: 15,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 0.5,
  },
  totalValue: {
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
  },
  checkoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    gap: 8,
    marginTop: 4,
  },
  checkoutBtnText: {
    fontSize: 13,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 2,
  },
});
