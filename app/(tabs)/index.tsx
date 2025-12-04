import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Ionicons } from '@expo/vector-icons';
import { Image } from "expo-image";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Animated, Dimensions, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import MapView, { Marker } from "react-native-maps";

// Firebase
import { initializeApp } from "firebase/app";
import { getDatabase, onValue, ref } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBiJllhgiUSXVNB41Cm7IrtnoTuIa1VCSU",
  authDomain: "reactnative-725a2.firebaseapp.com",
  databaseURL: "https://reactnative-725a2-default-rtdb.firebaseio.com",
  projectId: "reactnative-725a2",
  storageBucket: "reactnative-725a2.firebasestorage.app",
  messagingSenderId: "602709503417",
  appId: "1:602709503417:web:b4601b78164038c5aada68"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const DEFAULT_LAT = -7.77040605996819;
const DEFAULT_LNG = 110.39525209876123;
const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const [userLocation, setUserLocation] = useState<Location.LocationObject | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [kostLocations, setKostLocations] = useState<Array<any>>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const fadeAnim = new Animated.Value(0);
  const slideAnim = new Animated.Value(50);

  useEffect(() => {
    // Animasi entrance
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      })
    ]).start();

    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setErrorMsg("Izin lokasi ditolak. Aktifkan GPS untuk fitur ini.");
        return;
      }
      try {
        let location = await Location.getCurrentPositionAsync({});
        setUserLocation(location);
      } catch (err) {
        setErrorMsg("Tidak bisa mengambil lokasi. Pastikan GPS aktif.");
        console.error(err);
      }
    })();

    const kostRef = ref(db, "points/");
    const unsubscribe = onValue(kostRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const locationsArray = Object.keys(data).map((key) => {
          const p = data[key] || {};
          let lat = DEFAULT_LAT;
          let lng = DEFAULT_LNG;
          if (p.coordinates) {
            const parts = String(p.coordinates).split(",").map((s) => parseFloat(s.trim()));
            if (parts.length >= 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
              lat = parts[0];
              lng = parts[1];
            }
          }
          return {
            id: key,
            lat,
            lng,
            name: p.name || "Kost",
            alamat: p.alamat || "",
            harga: p.harga || null,
            detail: p.detail || "",
            nomor: p.nomor || "",
            kategori: p.kategori || "Campur",
            fasilitas: p.fasilitas || [],
            rating: p.rating || 4.0 + Math.random(),
          };
        });
        setKostLocations(locationsArray);
      } else {
        setKostLocations([]);
      }
    });

    return () => unsubscribe();
  }, []);

  const openGoogleMaps = (lat = DEFAULT_LAT, lng = DEFAULT_LNG) => {
    const url = `https://www.google.com/maps?q=${lat},${lng}`;
    Linking.openURL(url);
  };

  const toggleFavorite = (id: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(id)) {
        newFavorites.delete(id);
      } else {
        newFavorites.add(id);
      }
      return newFavorites;
    });
  };

  const categories = ["Semua", "Putra", "Putri", "Campur", "Eksklusif", "Harian"];
  
  const filteredKosts = selectedCategory === "Semua" 
    ? kostLocations 
    : kostLocations.filter(k => k.kategori === selectedCategory);

  const stats = [
    { icon: "home", label: "Kost Tersedia", value: kostLocations.length, color: "#185da1" },
    { icon: "star", label: "Rating Tertinggi", value: "4.8", color: "#FFB800" },
    { icon: "location", label: "Area Jogja", value: "15+", color: "#00C853" },
  ];

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#d8eafcff", dark: "#1D3D47" }}
      headerImage={<Image source={require("@/assets/images/logo.png")} style={styles.headerLogo} />}
    >
      {/* Hero Section with Gradient */}
      <Animated.View style={[styles.heroContainer, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <ThemedView style={styles.headerContainer}>
          <ThemedText type="title" style={styles.appTitle}>
          KostHub
          </ThemedText>
          <ThemedText style={styles.subText}>
            Temukan hunian impianmu dengan mudah dan cepat
          </ThemedText>
        </ThemedView>

        {/* Stats Cards */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.statsContainer}>
          {stats.map((stat, index) => (
            <View key={index} style={[styles.statCard, { borderLeftColor: stat.color }]}>
              <Ionicons name={stat.icon as any} size={24} color={stat.color} />
              <ThemedText style={styles.statValue}>{stat.value}</ThemedText>
              <ThemedText style={styles.statLabel}>{stat.label}</ThemedText>
            </View>
          ))}
        </ScrollView>

        {/* Enhanced Search Button with Icon */}
        <TouchableOpacity 
          style={styles.searchButton} 
          onPress={() => router.push("/lokasi")}
          activeOpacity={0.8}
        >
          <Ionicons name="search" size={20} color="#fff" style={{ marginRight: 8 }} />
          <ThemedText style={styles.searchButtonText}>
            Cari Kost Impianmu Sekarang
          </ThemedText>
          <Ionicons name="arrow-forward" size={20} color="#fff" style={{ marginLeft: 8 }} />
        </TouchableOpacity>
      </Animated.View>

      {/* View Mode Toggle */}
      <View style={styles.viewModeContainer}>
        <TouchableOpacity
          style={[styles.viewModeButton, viewMode === 'list' && styles.viewModeActive]}
          onPress={() => setViewMode('list')}
        >
          <Ionicons name="list" size={20} color={viewMode === 'list' ? "#fff" : "#185da1"} />
          <ThemedText style={[styles.viewModeText, viewMode === 'list' && styles.viewModeTextActive]}>
            List
          </ThemedText>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.viewModeButton, viewMode === 'map' && styles.viewModeActive]}
          onPress={() => setViewMode('map')}
        >
          <Ionicons name="map" size={20} color={viewMode === 'map' ? "#fff" : "#185da1"} />
          <ThemedText style={[styles.viewModeText, viewMode === 'map' && styles.viewModeTextActive]}>
            Peta
          </ThemedText>
        </TouchableOpacity>
      </View>

      {/* Enhanced Categories with Icons */}
      <ThemedText type="subtitle" style={styles.sectionTitle}>
        <Ionicons name="grid" size={20} /> Kategori
      </ThemedText>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
        {categories.map((cat, index) => {
          const isSelected = selectedCategory === cat;
          return (
            <TouchableOpacity
              key={index}
              style={[styles.categoryCard, isSelected && styles.categoryCardActive]}
              onPress={() => setSelectedCategory(cat)}
              activeOpacity={0.7}
            >
              <ThemedText style={[styles.categoryText, isSelected && styles.categoryTextActive]}>
                {cat}
              </ThemedText>
              {isSelected && <View style={styles.categoryDot} />}
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {viewMode === 'list' ? (
        <>
          {/* Rekomendasi Premium */}
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              <Ionicons name="flame" size={20} color="#FF6B35" /> Rekomendasi Premium
            </ThemedText>
            <TouchableOpacity>
              <ThemedText style={styles.seeAllText}>Lihat Semua →</ThemedText>
            </TouchableOpacity>
          </View>
          
          <ThemedView style={styles.kostCard}>
            <Image source={require('../../assets/images/KostM.png')} style={styles.kostImage} />
            
            {/* Premium Badge */}
            <View style={styles.premiumBadge}>
              <Ionicons name="trophy" size={14} color="#fff" />
              <ThemedText style={styles.premiumText}>PREMIUM</ThemedText>
            </View>

            {/* Rating with Animation */}
            <View style={styles.ratingTag}>
              <Ionicons name="star" size={14} color="#FFD700" />
              <ThemedText style={styles.ratingText}>4.6</ThemedText>
            </View>

            {/* Favorite Button */}
            <TouchableOpacity 
              style={styles.favoriteButton}
              onPress={() => toggleFavorite('kost-m')}
            >
              <Ionicons 
                name={favorites.has('kost-m') ? "heart" : "heart-outline"} 
                size={24} 
                color={favorites.has('kost-m') ? "#FF6B6B" : "#fff"} 
              />
            </TouchableOpacity>

            <ThemedText type="subtitle" style={styles.kostTitle}>
              Kost M – Executive Residence
            </ThemedText>
            
            <View style={styles.priceContainer}>
              <ThemedText style={styles.kostPrice}>Rp 2.000.000</ThemedText>
              <ThemedText style={styles.priceUnit}>/bulan</ThemedText>
            </View>

            {/* Facilities */}
            <View style={styles.facilitiesContainer}>
              {["wifi", "bed", "car"].map((icon, idx) => (
                <View key={idx} style={styles.facilityChip}>
                  <Ionicons name={icon as any} size={14} color="#185da1" />
                </View>
              ))}
              <ThemedText style={styles.facilityMore}>+5 Lainnya</ThemedText>
            </View>

            <View style={styles.locationRow}>
              <Ionicons name="location" size={16} color="#666" />
              <ThemedText style={styles.kostLocation}>
                Jl. Tantular No.415, Condongcatur, Depok, Sleman
              </ThemedText>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.mapsButton} onPress={() => openGoogleMaps()}>
                <Ionicons name="navigate" size={18} color="#fff" />
                <ThemedText style={styles.mapsButtonText}>Rute</ThemedText>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.detailButton} onPress={() => router.push("/lokasi")}>
                <Ionicons name="information-circle" size={18} color="#185da1" />
                <ThemedText style={styles.detailButtonText}>Detail</ThemedText>
              </TouchableOpacity>
            </View>
          </ThemedView>

          {/* List Kost dari Firebase */}
          {filteredKosts.length > 0 && (
            <>
              <View style={styles.sectionHeader}>
                <ThemedText type="subtitle" style={styles.sectionTitle}>
                  <Ionicons name="list" size={20} /> Daftar Kost ({filteredKosts.length})
                </ThemedText>
              </View>

              {filteredKosts.map((kost, index) => (
                <ThemedView key={kost.id} style={styles.kostCardSmall}>
                  <View style={styles.kostCardContent}>
                    <View style={styles.kostIconContainer}>
                      <Ionicons name="home" size={32} color="#185da1" />
                    </View>
                    
                    <View style={styles.kostInfo}>
                      <ThemedText style={styles.kostTitleSmall}>{kost.name}</ThemedText>
                      <View style={styles.ratingRowSmall}>
                        <Ionicons name="star" size={12} color="#FFD700" />
                        <ThemedText style={styles.ratingSmall}>{kost.rating.toFixed(1)}</ThemedText>
                      </View>
                      {kost.harga && (
                        <ThemedText style={styles.priceSmall}>
                          Rp {typeof kost.harga === 'number' ? kost.harga.toLocaleString('id-ID') : kost.harga}
                        </ThemedText>
                      )}
                    </View>

                    <TouchableOpacity 
                      style={styles.miniMapButton}
                      onPress={() => openGoogleMaps(kost.lat, kost.lng)}
                    >
                      <Ionicons name="navigate" size={20} color="#185da1" />
                    </TouchableOpacity>
                  </View>
                </ThemedView>
              ))}
            </>
          )}
        </>
      ) : (
        <>
          {/* Map View */}
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            <Ionicons name="map" size={20} /> Peta Lokasi Interaktif
          </ThemedText>
          <ThemedView style={styles.mapCard}>
            {errorMsg && (
              <View style={styles.errorContainer}>
                <Ionicons name="alert-circle" size={24} color="#FF6B6B" />
                <Text style={styles.errorText}>{errorMsg}</Text>
              </View>
            )}
            {!userLocation && !errorMsg && (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#185da1" />
                <ThemedText style={styles.loadingText}>Memuat peta...</ThemedText>
              </View>
            )}
            {userLocation && (
              <MapView
                style={styles.map}
                initialRegion={{
                  latitude: userLocation.coords.latitude,
                  longitude: userLocation.coords.longitude,
                  latitudeDelta: 0.02,
                  longitudeDelta: 0.02,
                }}
                showsUserLocation
                showsMyLocationButton
              >
                <Marker
                  coordinate={{
                    latitude: userLocation.coords.latitude,
                    longitude: userLocation.coords.longitude,
                  }}
                  title="Lokasi Anda"
                  pinColor="blue"
                />

                {kostLocations.map((kost) => {
                  // Tentukan warna berdasarkan kategori
                  let markerColor = "#185da1"; // Default
                  if (kost.kategori === "Putra") {
                    markerColor = "#2196F3"; // Biru untuk putra
                  } else if (kost.kategori === "Putri") {
                    markerColor = "#E91E63"; // Pink untuk putri
                  } else if (kost.kategori === "Campur") {
                    markerColor = "#9C27B0"; // Ungu untuk campur
                  } else if (kost.kategori === "Eksklusif") {
                    markerColor = "#FF6B35"; // Orange untuk eksklusif
                  } else if (kost.kategori === "Harian") {
                    markerColor = "#00C853"; // Hijau untuk harian
                  }

                  return (
                    <Marker
                      key={kost.id}
                      coordinate={{ latitude: kost.lat, longitude: kost.lng }}
                      title={kost.name}
                      description={`${kost.kategori}${kost.alamat ? ` • ${kost.alamat}` : ''}${kost.harga ? ` • Rp ${typeof kost.harga === 'number' ? kost.harga.toLocaleString('id-ID') : kost.harga}` : ''}`}
                    >
                      <View style={[styles.customMarker, { backgroundColor: markerColor }]}>
                        <Ionicons name="location" size={18} color="#fff" />
                      </View>
                    </Marker>
                  );
                })}
              </MapView>
            )}
          </ThemedView>
        </>
      )}

      {/* Quick Actions */}
      <ThemedText type="subtitle" style={[styles.sectionTitle, { marginTop: 20 }]}>
        <Ionicons name="flash" size={20} /> Aksi Cepat
      </ThemedText>
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.quickActionCard}>
          <Ionicons name="chatbubbles" size={28} color="#185da1" />
          <ThemedText style={styles.quickActionText}>Live Chat</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickActionCard}>
          <Ionicons name="bookmark" size={28} color="#185da1" />
          <ThemedText style={styles.quickActionText}>Favorit</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickActionCard}>
          <Ionicons name="notifications" size={28} color="#185da1" />
          <ThemedText style={styles.quickActionText}>Notifikasi</ThemedText>
        </TouchableOpacity>
      </View>

      
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerLogo: { height: 190, width: 200, position: "absolute", top: 0, left: 0, resizeMode: "contain" },
  heroContainer: { marginBottom: 10 },
  headerContainer: { alignItems: "center", marginBottom: 20 },
  appTitle: { color: "#185da1ff", fontWeight: "bold", fontSize: 32 },
  subText: { marginTop: 8, opacity: 0.7, textAlign: "center", paddingHorizontal: 20 },
  
  statsContainer: { marginVertical: 15 },
  statCard: { 
    backgroundColor: "#fff", 
    padding: 16, 
    borderRadius: 16, 
    marginRight: 12, 
    minWidth: 120, 
    alignItems: "center",
    borderLeftWidth: 4,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  statValue: { fontSize: 24, fontWeight: "bold", color: "#185da1", marginTop: 8 },
  statLabel: { fontSize: 12, color: "#666", marginTop: 4, textAlign: "center" },

  searchButton: { 
    backgroundColor: "#185da1ff", 
    padding: 10, 
    borderRadius: 16, 
    marginVertical: 14, 
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    elevation: 5,
    shadowColor: "#185da1",
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  searchButtonText: { color: "#fff", fontWeight: "700", fontSize: 16 },

  viewModeContainer: { 
    flexDirection: "row", 
    backgroundColor: "#f0f0f0", 
    borderRadius: 12, 
    padding: 4, 
    marginBottom: 16 
  },
  viewModeButton: { 
    flex: 1, 
    flexDirection: "row", 
    alignItems: "center", 
    justifyContent: "center", 
    padding: 10, 
    borderRadius: 10 
  },
  viewModeActive: { backgroundColor: "#185da1" },
  viewModeText: { marginLeft: 6, color: "#185da1", fontWeight: "600" },
  viewModeTextActive: { color: "#fff" },

  sectionHeader: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    alignItems: "center", 
    marginTop: 16, 
    marginBottom: 8 
  },
  sectionTitle: { color: "#185da1ff", fontWeight: "bold", fontSize: 18 },
  seeAllText: { color: "#185da1", fontWeight: "600", fontSize: 14 },

  categoryScroll: { marginBottom: 20 },
  categoryCard: { 
    backgroundColor: "#ffffff", 
    paddingVertical: 8, 
    paddingHorizontal: 20, 
    borderRadius: 25, 
    marginRight: 10, 
    elevation: 2, 
    borderWidth: 2, 
    borderColor: "#e0e0e0",
    position: "relative",
  },
  categoryCardActive: { 
    backgroundColor: "#185da1", 
    borderColor: "#185da1",
    elevation: 4,
  },
  categoryText: { color: "#666", fontWeight: "600" },
  categoryTextActive: { color: "#fff" },
  categoryDot: { 
    position: "absolute", 
    top: -4, 
    right: -4, 
    width: 8, 
    height: 8, 
    borderRadius: 4, 
    backgroundColor: "#FFB800" 
  },

  kostCard: { 
    backgroundColor: "#ffffff", 
    padding: 0, 
    borderRadius: 20, 
    marginBottom: 20, 
    shadowColor: "#000", 
    shadowOpacity: 0.15, 
    shadowRadius: 15, 
    elevation: 5, 
    overflow: "hidden",
  },
  kostImage: { width: "100%", height: 200 },
  premiumBadge: { 
    position: "absolute", 
    top: 16, 
    left: 16, 
    backgroundColor: "#FF6B35", 
    paddingVertical: 6, 
    paddingHorizontal: 12, 
    borderRadius: 20, 
    flexDirection: "row", 
    alignItems: "center",
    elevation: 4,
  },
  premiumText: { color: "#fff", fontWeight: "700", fontSize: 11, marginLeft: 4 },
  ratingTag: { 
    position: "absolute", 
    top: 16, 
    right: 16, 
    backgroundColor: "#185da1ff", 
    paddingVertical: 6, 
    paddingHorizontal: 12, 
    borderRadius: 20, 
    flexDirection: "row", 
    alignItems: "center",
    elevation: 4,
  },
  ratingText: { color: "#fff", fontWeight: "700", marginLeft: 4 },
  favoriteButton: { 
    position: "absolute", 
    top: 160, 
    right: 16, 
    backgroundColor: "rgba(0,0,0,0.5)", 
    padding: 8, 
    borderRadius: 25,
    elevation: 4,
  },

  kostTitle: { marginTop: 16, marginHorizontal: 16, fontWeight: "700", fontSize: 18 },
  priceContainer: { flexDirection: "row", alignItems: "baseline", marginHorizontal: 16, marginTop: 8 },
  kostPrice: { fontSize: 20, color: "#185da1", fontWeight: "700" },
  priceUnit: { fontSize: 14, color: "#666", marginLeft: 4 },

  facilitiesContainer: { 
    flexDirection: "row", 
    alignItems: "center", 
    marginHorizontal: 16, 
    marginTop: 12 
  },
  facilityChip: { 
    backgroundColor: "#e3f2fd", 
    padding: 8, 
    borderRadius: 8, 
    marginRight: 8 
  },
  facilityMore: { fontSize: 12, color: "#666", marginLeft: 4 },

  locationRow: { 
    flexDirection: "row", 
    alignItems: "flex-start", 
    marginHorizontal: 16, 
    marginTop: 12 
  },
  kostLocation: { fontSize: 14, color: "#666", marginLeft: 6, flex: 1 },

  actionButtons: { 
    flexDirection: "row", 
    marginHorizontal: 16, 
    marginTop: 16, 
    marginBottom: 16, 
    gap: 10 
  },
  mapsButton: { 
    flex: 1, 
    backgroundColor: "#185da1ff", 
    padding: 10, 
    borderRadius: 12, 
    alignItems: "center", 
    flexDirection: "row", 
    justifyContent: "center",
    elevation: 3,
  },
  mapsButtonText: { color: "white", fontWeight: "700", fontSize: 15, marginLeft: 6 },
  detailButton: { 
    flex: 1, 
    backgroundColor: "#fff", 
    padding: 8, 
    borderRadius: 12, 
    alignItems: "center", 
    flexDirection: "row", 
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#185da1",
  },
  detailButtonText: { color: "#185da1", fontWeight: "700", fontSize: 15, marginLeft: 6 },

  kostCardSmall: { 
    backgroundColor: "#fff", 
    padding: 14, 
    borderRadius: 16, 
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  kostCardContent: { flexDirection: "row", alignItems: "center" },
  kostIconContainer: { 
    backgroundColor: "#e3f2fd", 
    padding: 12, 
    borderRadius: 12, 
    marginRight: 12 
  },
  kostInfo: { flex: 1 },
  kostTitleSmall: { fontWeight: "700", fontSize: 16, marginBottom: 4 },
  ratingRowSmall: { flexDirection: "row", alignItems: "center", marginBottom: 4 },
  ratingSmall: { fontSize: 12, color: "#666", marginLeft: 4 },
  priceSmall: { fontSize: 14, color: "#185da1", fontWeight: "600" },
  miniMapButton: { 
    backgroundColor: "#e3f2fd", 
    padding: 10, 
    borderRadius: 12 
  },

  mapCard: { 
    backgroundColor: "#fff", 
    borderRadius: 20, 
    overflow: "hidden", 
    padding: 0, 
    shadowColor: "#000", 
    shadowOpacity: 0.15, 
    shadowRadius: 15, 
    elevation: 5,
    marginBottom: 20,
  },
  map: { width: "100%", height: 300 },
  customMarker: { 
    padding: 6, 
    borderRadius: 20, 
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  errorContainer: { 
    alignItems: "center", 
    padding: 20, 
    flexDirection: "row", 
    justifyContent: "center" 
  },
  errorText: { color: "#FF6B6B", textAlign: "center", marginLeft: 8, fontWeight: "600" },
  loadingContainer: { padding: 30, alignItems: "center" },
  loadingText: { marginTop: 10, color: "#666" },

  quickActions: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    marginBottom: 30 
  },
  quickActionCard: { 
    flex: 1, 
    backgroundColor: "#fff", 
    padding: 16, 
    borderRadius: 16, 
    alignItems: "center", 
    marginHorizontal: 6,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  quickActionText: { 
    marginTop: 8, 
    fontSize: 12, 
    fontWeight: "600", 
    color: "#666" 
  },

  legendContainer: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginBottom: 30,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  legendDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
  },
  legendText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
});