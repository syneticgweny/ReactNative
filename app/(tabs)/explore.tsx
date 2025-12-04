import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { StyleSheet, TouchableOpacity, View, ScrollView, Animated } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef } from 'react';

import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Collapsible } from "@/components/ui/collapsible";
import { Fonts } from "@/constants/theme";

export default function TabTwoScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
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
  }, []);

  const features = [
    {
      icon: "search",
      title: "Pencarian Pintar",
      description: "Cari kost berdasarkan lokasi, harga, dan kategori dengan mudah",
      color: "#2196F3"
    },
    {
      icon: "navigate",
      title: "Navigasi GPS",
      description: "Arahkan langsung ke lokasi kost dengan Google Maps",
      color: "#00C853"
    },
    {
      icon: "home",
      title: "Daftar Kost Gratis",
      description: "Upload dan kelola informasi kost kamu dengan cepat",
      color: "#FF6B35"
    },
    {
      icon: "shield-checkmark",
      title: "Data Terverifikasi",
      description: "Informasi kost yang akurat dan terpercaya",
      color: "#9C27B0"
    }
  ];

  const steps = [
    {
      number: "1",
      icon: "create",
      title: "Isi Formulir",
      description: "Lengkapi data kost seperti nama, harga, alamat, dan fasilitas"
    },
    {
      number: "2",
      icon: "location",
      title: "Tentukan Lokasi",
      description: "Ambil koordinat GPS otomatis atau input manual"
    },
    {
      number: "3",
      icon: "camera",
      title: "Pilih Kategori",
      description: "Tentukan kategori kost: Putra, Putri, Campur, Eksklusif, atau Harian"
    },
    {
      number: "4",
      icon: "checkmark-circle",
      title: "Simpan & Publikasi",
      description: "Kost kamu langsung tampil dan bisa dilihat pengguna lain"
    }
  ];

  const stats = [
    { icon: "home", value: "500+", label: "Kost Terdaftar" },
    { icon: "people", value: "10K+", label: "Pengguna Aktif" },
    { icon: "star", value: "4.8", label: "Rating Aplikasi" },
    { icon: "location", value: "15+", label: "Area Terjangkau" }
  ];

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#d8eafcff", dark: "#1D3D47" }}
      headerImage={
        <Image
          source={require("@/assets/images/logo.png")}
          style={styles.headerLogo}
        />
      }
    >
      <Animated.View style={[styles.container, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        {/* Hero Section */}
        <ThemedView style={styles.heroContainer}>
          

          <ThemedText type="title" style={styles.mainTitle}>
            KostHub
          </ThemedText>

          <ThemedText style={styles.tagline}>
            Platform Pencarian Kost Modern & Terpercaya
          </ThemedText>
        </ThemedView>


        {/* Stats Cards */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.statsContainer}
        >
          {stats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <Ionicons name={stat.icon as any} size={28} color="#185da1" />
              <ThemedText style={styles.statValue}>{stat.value}</ThemedText>
              <ThemedText style={styles.statLabel}>{stat.label}</ThemedText>
            </View>
          ))}
        </ScrollView>

        {/* Introduction Card */}
        <ThemedView style={styles.introCard}>
          <View style={styles.cardHeader}>
            <Ionicons name="information-circle" size={24} color="#185da1" />
            <ThemedText type="subtitle" style={styles.cardTitle}>
              Tentang KostHub
            </ThemedText>
          </View>
          <ThemedText style={styles.introText}>
            Selamat datang di <ThemedText type="defaultSemiBold">KostHub</ThemedText> —
            platform pencarian kost modern yang memudahkan Anda menemukan hunian
            terbaik di berbagai lokasi dengan cepat, mudah, dan akurat.
          </ThemedText>
        </ThemedView>

        {/* Features Section */}
        <ThemedView style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Ionicons name="sparkles" size={24} color="#FF6B35" />
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Fitur Unggulan
            </ThemedText>
          </View>

          {features.map((feature, index) => (
            <View key={index} style={styles.featureCard}>
              <View style={[styles.featureIcon, { backgroundColor: `${feature.color}15` }]}>
                <Ionicons name={feature.icon as any} size={28} color={feature.color} />
              </View>
              <View style={styles.featureContent}>
                <ThemedText style={styles.featureTitle}>{feature.title}</ThemedText>
                <ThemedText style={styles.featureDescription}>
                  {feature.description}
                </ThemedText>
              </View>
            </View>
          ))}
        </ThemedView>

        {/* What You Get */}
        <Collapsible title="Apa yang Kamu Dapatkan?">
          <View style={styles.benefitsList}>
            <View style={styles.benefitItem}>
              <Ionicons name="checkmark-circle" size={20} color="#00C853" />
              <ThemedText style={styles.benefitText}>
                Informasi nomor kontak yang dapat dihubungi
              </ThemedText>
            </View>
            <View style={styles.benefitItem}>
              <Ionicons name="checkmark-circle" size={20} color="#00C853" />
              <ThemedText style={styles.benefitText}>
                Harga kost per bulan yang transparan
              </ThemedText>
            </View>
            <View style={styles.benefitItem}>
              <Ionicons name="checkmark-circle" size={20} color="#00C853" />
              <ThemedText style={styles.benefitText}>
                Detail fasilitas lengkap (WiFi, AC, Kamar Mandi, dll)
              </ThemedText>
            </View>
            <View style={styles.benefitItem}>
              <Ionicons name="checkmark-circle" size={20} color="#00C853" />
              <ThemedText style={styles.benefitText}>
                Lokasi kost akurat pada peta interaktif
              </ThemedText>
            </View>
            <View style={styles.benefitItem}>
              <Ionicons name="checkmark-circle" size={20} color="#00C853" />
              <ThemedText style={styles.benefitText}>
                Rating kost
              </ThemedText>
            </View>
          </View>

          <ThemedText style={styles.benefitNote}>
            Sempurna untuk mahasiswa, pekerja, dan pendatang yang mencari hunian ideal!
          </ThemedText>
        </Collapsible>

        {/* Tutorial Section */}
        <Collapsible title="Cara Mendaftarkan Kost Kamu">
          <ThemedText style={styles.tutorialIntro}>
            Ikuti 4 langkah mudah untuk mendaftarkan kost milikmu:
          </ThemedText>

          {steps.map((step, index) => (
            <View key={index} style={styles.stepCard}>
              <View style={styles.stepNumber}>
                <ThemedText style={styles.stepNumberText}>{step.number}</ThemedText>
              </View>
              <View style={styles.stepIconContainer}>
                <Ionicons name={step.icon as any} size={24} color="#185da1" />
              </View>
              <View style={styles.stepContent}>
                <ThemedText style={styles.stepTitle}>{step.title}</ThemedText>
                <ThemedText style={styles.stepDescription}>
                  {step.description}
                </ThemedText>
              </View>
            </View>
          ))}

          <View style={styles.successBanner}>
            <Ionicons name="checkmark-circle" size={24} color="#00C853" />
            <ThemedText style={styles.successText}>
              Setelah disimpan, kostmu akan langsung tampil dan dapat dicari oleh ribuan pengguna!
            </ThemedText>
          </View>
        </Collapsible>

        {/* Why Choose Us */}
        <Collapsible title="Kenapa Memilih KostHub?">
          <View style={styles.whyCard}>
            <View style={styles.whyItem}>
              <View style={styles.whyIcon}>
                <Ionicons name="flash" size={20} color="#FFB800" />
              </View>
              <View style={styles.whyContent}>
                <ThemedText style={styles.whyTitle}>Cepat & Mudah</ThemedText>
                <ThemedText style={styles.whyDescription}>
                  Proses pencarian dan pendaftaran yang simpel dalam hitungan menit
                </ThemedText>
              </View>
            </View>

            <View style={styles.whyItem}>
              <View style={styles.whyIcon}>
                <Ionicons name="shield-checkmark" size={20} color="#00C853" />
              </View>
              <View style={styles.whyContent}>
                <ThemedText style={styles.whyTitle}>Terpercaya</ThemedText>
                <ThemedText style={styles.whyDescription}>
                  Data terverifikasi dan informasi yang akurat
                </ThemedText>
              </View>
            </View>

            <View style={styles.whyItem}>
              <View style={styles.whyIcon}>
                <Ionicons name="people" size={20} color="#2196F3" />
              </View>
              <View style={styles.whyContent}>
                <ThemedText style={styles.whyTitle}>Komunitas Besar</ThemedText>
                <ThemedText style={styles.whyDescription}>
                  Bergabung dengan ribuan pengguna aktif di seluruh Indonesia
                </ThemedText>
              </View>
            </View>
          </View>
        </Collapsible>

        {/* Quick Guide */}
        <Collapsible title="Panduan Cepat">
          <View style={styles.guideContainer}>
            <View style={styles.guideItem}>
              <Ionicons name="home" size={20} color="#185da1" />
              <ThemedText style={styles.guideText}>
                Tab <ThemedText type="defaultSemiBold">Home</ThemedText> untuk melihat daftar kost
              </ThemedText>
            </View>
            <View style={styles.guideItem}>
              <Ionicons name="map" size={20} color="#185da1" />
              <ThemedText style={styles.guideText}>
                Tab <ThemedText type="defaultSemiBold">Lokasi</ThemedText> untuk melihat peta interaktif
              </ThemedText>
            </View>
            <View style={styles.guideItem}>
              <Ionicons name="add-circle" size={20} color="#185da1" />
              <ThemedText style={styles.guideText}>
                Tombol <ThemedText type="defaultSemiBold">+</ThemedText> untuk menambah kost baru
              </ThemedText>
            </View>
            <View style={styles.guideItem}>
              <Ionicons name="information-circle" size={20} color="#185da1" />
              <ThemedText style={styles.guideText}>
                Tab <ThemedText type="defaultSemiBold">Tentang</ThemedText> untuk bantuan
              </ThemedText>
            </View>
          </View>
        </Collapsible>

        {/* CTA Section */}
        <ThemedView style={styles.ctaContainer}>
          <View style={styles.ctaContent}>
            <Ionicons name="rocket" size={40} color="#185da1" />
            <ThemedText type="subtitle" style={styles.ctaTitle}>
              Siap Untuk Memulai?
            </ThemedText>
            <ThemedText style={styles.ctaDescription}>
              Daftarkan kost kamu sekarang dan jangkau ribuan pencari kost!
            </ThemedText>
          </View>

          <TouchableOpacity
            style={styles.ctaButton}
            onPress={() => router.push("/forminputlocation")}
            activeOpacity={0.8}
          >
            
            <ThemedText style={styles.ctaButtonText}>
              Daftarkan Kost Sekarang
            </ThemedText>
            <Ionicons name="arrow-forward" size={20} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => router.push("/lokasi")}
            activeOpacity={0.8}
          >
            <Ionicons name="search" size={20} color="#185da1" />
            <ThemedText style={styles.secondaryButtonText}>
              Cari Kost
            </ThemedText>
          </TouchableOpacity>
        </ThemedView>

        {/* Footer */}
        <View style={styles.footer}>
          <ThemedText style={styles.footerText}>
            Shafa Salsabila (23/519778/SV/23177)
          </ThemedText>
          <ThemedText style={styles.footerSubtext}>
            © 2024 KostHub. All rights reserved.
          </ThemedText>
        </View>
      </Animated.View>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  headerLogo: {
    height: 190,
    width: 200,
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    resizeMode: "contain",
  },

  heroContainer: {
    alignItems: "center",
    marginBottom: 24,
    paddingVertical: 20,
  },

  iconBadge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#e3f2fd",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },

  mainTitle: {
    fontFamily: Fonts.rounded,
    fontSize: 32,
    color: "#185da1",
    fontWeight: "bold",
    marginBottom: 8,
  },

  tagline: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    paddingHorizontal: 20,
    lineHeight: 22,
  },

  statsContainer: {
    marginBottom: 30,
  },

  statCard: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 16,
    marginRight: 10,
    minWidth: 120,
    maxWidth: 120,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },

  statValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#185da1",
    marginTop: 8,
  },

  statLabel: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
    textAlign: "center",
  },

  introCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
  },

  cardTitle: {
    color: "#185da1",
    fontWeight: "bold",
  },

  introText: {
    fontSize: 15,
    lineHeight: 24,
    color: "#333",
  },

  sectionContainer: {
    marginBottom: 20,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
  },

  sectionTitle: {
    color: "#185da1",
    fontWeight: "bold",
  },

  featureCard: {
    backgroundColor: "#fff",
    flexDirection: "row",
    padding: 8,
    borderRadius: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    alignItems: "center",
  },

  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },

  featureContent: {
    flex: 1,
  },

  featureTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#333",
    marginBottom: 4,
  },

  featureDescription: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },

  benefitsList: {
    marginBottom: 16,
  },

  benefitItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    marginBottom: 12,
  },

  benefitText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: "#333",
  },

  benefitNote: {
    backgroundColor: "#fff3cd",
    padding: 12,
    borderRadius: 10,
    fontSize: 14,
    color: "#856404",
    lineHeight: 20,
  },

  tutorialIntro: {
    fontSize: 15,
    marginBottom: 16,
    color: "#666",
    lineHeight: 22,
  },

  stepCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 16,
    backgroundColor: "#f8fafc",
    padding: 8,
    borderRadius: 12,
    gap: 12,
  },

  stepNumber: {
    width: 30,
    height: 30,
    borderRadius: 16,
    backgroundColor: "#185da1",
    alignItems: "center",
    justifyContent: "center",
  },

  stepNumberText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  stepIconContainer: {
    width: 30,
    height: 30,
    borderRadius: 12,
    backgroundColor: "#e3f2fd",
    alignItems: "center",
    justifyContent: "center",
  },

  stepContent: {
    flex: 1,
  },

  stepTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#333",
    marginBottom: 4,
  },

  stepDescription: {
    fontSize: 13,
    color: "#666",
    lineHeight: 18,
  },

  successBanner: {
    flexDirection: "row",
    backgroundColor: "#e8f5e9",
    padding: 10,
    borderRadius: 12,
    gap: 10,
    alignItems: "center",
    marginTop: 8,
  },

  successText: {
    flex: 1,
    fontSize: 14,
    color: "#2e7d32",
    lineHeight: 20,
    fontWeight: "600",
  },

  whyCard: {
    gap: 16,
  },

  whyItem: {
    flexDirection: "row",
    gap: 12,
    alignItems: "flex-start",
  },

  whyIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#f8fafc",
    alignItems: "center",
    justifyContent: "center",
  },

  whyContent: {
    flex: 1,
  },

  whyTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#333",
    marginBottom: 4,
  },

  whyDescription: {
    fontSize: 13,
    color: "#666",
    lineHeight: 18,
  },

  guideContainer: {
    gap: 12,
  },

  guideItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#f8fafc",
    padding: 8,
    borderRadius: 10,
  },

  guideText: {
    flex: 1,
    fontSize: 14,
    color: "#333",
    lineHeight: 20,
  },

  ctaContainer: {
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 20,
    marginTop: 20,
    marginBottom: 20,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },

  ctaContent: {
    alignItems: "center",
    marginBottom: 20,
  },

  ctaTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#185da1",
    marginTop: 12,
    marginBottom: 8,
  },

  ctaDescription: {
    fontSize: 15,
    color: "#666",
    textAlign: "center",
    lineHeight: 22,
  },

  ctaButton: {
    backgroundColor: "#185da1",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    padding: 10,
    borderRadius: 16,
    marginBottom: 12,
    elevation: 4,
    shadowColor: "#185da1",
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },

  ctaButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  secondaryButton: {
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 8,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#185da1",
  },

  secondaryButtonText: {
    color: "#185da1",
    fontSize: 15,
    fontWeight: "600",
  },

  footer: {
    alignItems: "center",
    paddingVertical: 24,
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
  },

  footerText: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },

  footerSubtext: {
    fontSize: 12,
    color: "#999",
  },

});