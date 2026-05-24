import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  SafeAreaView
} from 'react-native';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react-native';
import { CartContext } from '../context/Context'; // Apne context ka path check kar lena

interface CartItem {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
  size: string;
}

const CartScreen = () => {
  const { cart, setCart } = useContext<any>(CartContext);

  const handleIncrease = (id: number, size: string) => {
    const updatedCart = cart.map((item: CartItem) => {
      if (item.id === id && item.size === size) {
        return { ...item, quantity: item.quantity + 1 };
      }
      return item;
    });
    setCart(updatedCart);
  };

  const handleDecrease = (id: number, size: string) => {
    const updatedCart = cart.map((item: CartItem) => {
      if (item.id === id && item.size === size) {
        return item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item;
      }
      return item;
    }).filter((item: CartItem) => item.quantity > 0);
    setCart(updatedCart);
  };

  const handleDelete = (id: number, size: string) => {
    const updatedCart = cart.filter((item: CartItem) => !(item.id === id && item.size === size));
    setCart(updatedCart);
  };

  const subtotal = cart && cart.length > 0 ? cart.reduce((acc: number, item: CartItem) => acc + (item.price * item.quantity), 0) : 0;
  const discount = subtotal > 0 ? subtotal * 0.2 : 0;
  const deliveryFee = subtotal > 0 ? 15 : 0;
  const total = subtotal - discount + deliveryFee;

  const renderCartItem = ({ item }: { item: CartItem }) => (
    <View style={styles.cartCard}>
      <View style={styles.imgWrapper}>
        <Image source={{ uri: item.image }} style={styles.productImg} resizeMode="contain" />
      </View>
      
      <View style={styles.detailsContainer}>
        <View style={styles.cardHeader}>
          <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
          <TouchableOpacity onPress={() => handleDelete(item.id, item.size)}>
            <Trash2 color="red" size={20} />
          </TouchableOpacity>
        </View>

        <Text style={styles.sizeText}>Size: <Text style={{fontWeight: '600', color:'#000'}}>{item.size}</Text></Text>
        
        <View style={styles.priceRow}>
          <Text style={styles.price}>${(item.price * item.quantity).toFixed(2)}</Text>
          
          <View style={styles.counterContainer}>
            <TouchableOpacity onPress={() => handleDecrease(item.id, item.size)} style={styles.countBtn}>
              <Minus color="black" size={14} />
            </TouchableOpacity>
            <Text style={styles.countNum}>{item.quantity}</Text>
            <TouchableOpacity onPress={() => handleIncrease(item.id, item.size)} style={styles.countBtn}>
              <Plus color="black" size={14} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.mainHeader}>YOUR CART</Text>

      {/* 👉 SHURUAT MEIN AGAR KHALI HAI TOH SIRF EMPTY SCREEN DIKHEGI */}
      {(!cart || cart.length === 0) ? (
        <View style={styles.emptyContainer}>
          <ShoppingBag color="#aaa" size={60} style={{ marginBottom: 15 }} />
          <Text style={styles.emptyText}>Your cart is empty!</Text>
          <Text style={styles.emptySubText}>Add some items to start shopping</Text>
        </View>
      ) : (
        // Jab user add karega tabhi ye numbers aur details load hongi
        <View style={{ flex: 1 }}>
          <FlatList
            data={cart}
            renderItem={renderCartItem}
            keyExtractor={(item, index) => `${item.id}-${item.size}-${index}`}
            contentContainerStyle={{ paddingHorizontal: 15, paddingBottom: 20 }}
            showsVerticalScrollIndicator={false}
          />

          <View style={styles.summaryContainer}>
            <Text style={styles.summaryTitle}>Order Summary</Text>
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Discount (-20%)</Text>
              <Text style={[styles.summaryValue, { color: 'red' }]}>-${discount.toFixed(2)}</Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery Fee</Text>
              <Text style={styles.summaryValue}>${deliveryFee.toFixed(2)}</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.summaryRow}>
              <Text style={[styles.summaryTitle, { fontSize: 18 }]}>Total</Text>
              <Text style={[styles.summaryTitle, { fontSize: 18 }]}>${total.toFixed(2)}</Text>
            </View>

            <TouchableOpacity style={styles.checkoutBtn}>
              <Text style={styles.checkoutText}>Go to Checkout</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  mainHeader: { fontSize: 32, fontWeight: '900', paddingHorizontal: 15, marginVertical: 15, color: '#000' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingBottom: 100 },
  emptyText: { fontSize: 20, color: '#333', fontWeight: 'bold' },
  emptySubText: { fontSize: 14, color: '#888', marginTop: 5 },
  
  cartCard: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 15, padding: 12, marginBottom: 15, borderWidth: 1, borderColor: '#f0f0f0' },
  imgWrapper: { width: 100, height: 100, backgroundColor: '#f2f0f1', borderRadius: 15, justifyContent: 'center', alignItems: 'center', padding: 5 },
  productImg: { width: '100%', height: '100%' },
  detailsContainer: { flex: 1, marginLeft: 15, justifyContent: 'space-between' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 16, fontWeight: 'bold', color: '#000', width: '85%' },
  sizeText: { fontSize: 14, color: '#666', marginTop: 2 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  price: { fontSize: 20, fontWeight: 'bold', color: '#000' },
  
  counterContainer: { flexDirection: 'row', backgroundColor: '#f0f0f0', borderRadius: 20, alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4 },
  countBtn: { padding: 6 },
  countNum: { fontSize: 14, fontWeight: 'bold', marginHorizontal: 10, color: '#000' },

  summaryContainer: { backgroundColor: '#fff', borderTopLeftRadius: 25, borderTopRightRadius: 25, padding: 20, borderTopWidth: 1, borderColor: '#eee', elevation: 10, shadowColor: '#000', shadowOffset: { width: 0, height: -3 }, shadowOpacity: 0.1, shadowRadius: 5 },
  summaryTitle: { fontSize: 20, fontWeight: 'bold', color: '#000', marginBottom: 15 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 6 },
  summaryLabel: { color: '#666', fontSize: 15 },
  summaryValue: { fontWeight: 'bold', fontSize: 15, color: '#000' },
  divider: { height: 1, backgroundColor: '#eee', marginVertical: 10 },
  checkoutBtn: { backgroundColor: 'black', width: '100%', height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center', marginTop: 15 },
  checkoutText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});

export default CartScreen;