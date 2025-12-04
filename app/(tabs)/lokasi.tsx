import { initializeApp } from 'firebase/app';
import { getDatabase, onValue, ref, remove } from 'firebase/database';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Linking,
    SafeAreaView,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function LokasiScreen() {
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

    const [sections, setSections] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [query, setQuery] = useState('');
    const [selectedFilter, setSelectedFilter] = useState('Semua');

    const router = useRouter();

    const handlePress = (coordinates) => {
        const [latitude, longitude] = coordinates.split(',').map((c) => c.trim());
        const url = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
        Linking.openURL(url);
    };

    const handleDelete = (id) => {
        Alert.alert(
            "🗑️ Hapus Kost", 
            "Apakah Anda yakin ingin menghapus data kost ini?", 
            [
                { text: "Batal", style: "cancel" },
                {
                    text: "Hapus",
                    style: "destructive",
                    onPress: () => {
                        const pointRef = ref(db, `points/${id}`);
                        remove(pointRef)
                            .then(() => Alert.alert('✅ Berhasil', 'Data kost berhasil dihapus'))
                            .catch(() => Alert.alert('❌ Error', 'Gagal menghapus data'));
                    },
                },
            ]
        );
    };

    const handleEdit = (item) => {
        router.push({
            pathname: "/formeditlocation",
            params: {
                id: item.id,
                name: item.name,
                coordinates: item.coordinates,
                accuration: item.accuration || "",
                alamat: item.alamat || "",
                harga: item.harga || "",
                detail: item.detail || "",
                nomor: item.nomor || "",
                kategori: item.kategori || "",
                ketersediaan: item.ketersediaan || "",
            },
        });
    };

    const handleCall = (nomor) => {
        if (nomor) {
            Linking.openURL(`tel:${nomor}`);
        }
    };

    const handleWhatsApp = (nomor) => {
        if (nomor) {
            Linking.openURL(`https://wa.me/${nomor.replace(/^0/, '62')}`);
        }
    };

    useEffect(() => {
        const pointsRef = ref(db, "points/");

        const unsubscribe = onValue(
            pointsRef,
            (snapshot) => {
                const data = snapshot.val();
                if (data) {
                    const pointsArray = Object.keys(data).map((key) => ({
                        id: key,
                        rating: data[key].rating || (4.0 + Math.random()).toFixed(1),
                        ...data[key],
                    }));

                    setSections([{ title: "Lokasi Tersimpan", data: pointsArray }]);
                } else {
                    setSections([]);
                }
                setLoading(false);
            },
            (error) => {
                console.error(error);
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, []);

    const rawData = useMemo(() => (sections[0]?.data ? sections[0].data : []), [sections]);

    const filteredData = useMemo(() => {
        let data = rawData;

        // Filter by category
        if (selectedFilter !== 'Semua') {
            data = data.filter(item => 
                (item.kategori || '').toLowerCase() === selectedFilter.toLowerCase()
            );
        }

        // Filter by search query
        if (query.trim()) {
            const q = query.toLowerCase();
            data = data.filter((item) => {
                const name = (item.name || '').toLowerCase();
                const address = (item.alamat || '').toLowerCase();
                const price = item.harga !== undefined ? String(item.harga).toLowerCase() : "";
                const detail = (item.detail || '').toLowerCase();
                const nomor = (item.nomor || '').toLowerCase();
                const kategori = (item.kategori || '').toLowerCase();

                return (
                    name.includes(q) ||
                    address.includes(q) ||
                    price.includes(q) ||
                    detail.includes(q) ||
                    nomor.includes(q) ||
                    kategori.includes(q)
                );
            });
        }

        return data;
    }, [rawData, query, selectedFilter]);

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        setTimeout(() => setRefreshing(false), 800);
    }, []);

    const getCategoryColor = (kategori) => {
        switch ((kategori || '').toLowerCase()) {
            case 'putra': return '#2196F3';
            case 'putri': return '#E91E63';
            case 'campur': return '#9C27B0';
            case 'eksklusif': return '#FF6B35';
            case 'harian': return '#00C853';
            default: return '#185da1';
        }
    };

    const getCategoryIcon = (kategori) => {
        switch ((kategori || '').toLowerCase()) {
            case 'putra': return 'male';
            case 'putri': return 'female';
            case 'campur': return 'people';
            case 'eksklusif': return 'star';
            case 'harian': return 'time';
            default: return 'home';
        }
    };

    const filters = ['Semua', 'Putra', 'Putri', 'Campur', 'Eksklusif', 'Harian'];

    if (loading) {
        return (
            <ThemedView style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#185da1" />
                <ThemedText style={styles.loadingText}>Memuat data...</ThemedText>
            </ThemedView>
        );
    }

    return (
        <View style={styles.page}>
            <SafeAreaView style={styles.safe}>
                {/* Header */}
                <View style={styles.header}>
                    
                    {/* Search Bar */}
                    <View style={styles.searchWrapper}>
                        <View style={styles.searchInner}>
                            <Ionicons name="search" size={20} color="#666" />
                            <TextInput
                                placeholder="Cari nama, alamat, harga..."
                                value={query}
                                onChangeText={setQuery}
                                style={styles.searchInput}
                                placeholderTextColor="#999"
                            />
                            {query.length > 0 && (
                                <TouchableOpacity onPress={() => setQuery('')} style={styles.clearButton}>
                                    <Ionicons name="close" size={18} color="#666" />
                                </TouchableOpacity>
                            )}
                        </View>
                    </View>

                    {/* Filter Chips */}
                    <View style={styles.filterContainer}>
                        <FlatList
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            data={filters}
                            keyExtractor={(item) => item}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={[
                                        styles.filterChip,
                                        selectedFilter === item && styles.filterChipActive
                                    ]}
                                    onPress={() => setSelectedFilter(item)}
                                >
                                    <ThemedText
                                        style={[
                                            styles.filterText,
                                            selectedFilter === item && styles.filterTextActive
                                        ]}
                                    >
                                        {item}
                                    </ThemedText>
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                </View>

                {filteredData.length > 0 ? (
                    <FlatList
                        data={filteredData}
                        keyExtractor={(item) => item.id}
                        contentContainerStyle={styles.listContent}
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        showsVerticalScrollIndicator={false}
                        renderItem={({ item }) => {
                            const categoryColor = getCategoryColor(item.kategori);
                            const categoryIcon = getCategoryIcon(item.kategori);

                            return (
                                <View style={styles.card}>
                                    {/* Category Badge */}
                                    <View style={[styles.categoryBadge, { backgroundColor: categoryColor }]}>
                                        <Ionicons name={categoryIcon as any} size={14} color="#fff" />
                                        <ThemedText style={styles.categoryText}>
                                            {item.kategori || 'Kost'}
                                        </ThemedText>
                                    </View>

                                    {/* Availability Badge */}
                                    <View style={[
                                        styles.availabilityBadge,
                                        { backgroundColor: item.ketersediaan === 'Tersedia' ? '#e8f5e9' : '#ffebee' }
                                    ]}>
                                        <Ionicons 
                                            name={item.ketersediaan === 'Tersedia' ? 'checkmark-circle' : 'close-circle'} 
                                            size={14} 
                                            color={item.ketersediaan === 'Tersedia' ? '#2e7d32' : '#c62828'} 
                                        />
                                        <ThemedText style={[
                                            styles.availabilityText,
                                            { color: item.ketersediaan === 'Tersedia' ? '#2e7d32' : '#c62828' }
                                        ]}>
                                            {item.ketersediaan || 'N/A'}
                                        </ThemedText>
                                    </View>

                                    {/* Card Header */}
                                    <TouchableOpacity activeOpacity={0.8}>
                                        <ThemedText style={styles.cardTitle}>{item.name}</ThemedText>
                                        
                                        {/* Rating */}
                                        <View style={styles.ratingRow}>
                                            <Ionicons name="star" size={16} color="#FFB800" />
                                            <ThemedText style={styles.ratingText}>{item.rating}</ThemedText>
                                        </View>

                                        {/* Price */}
                                        {item.harga && (
                                            <View style={styles.priceContainer}>
                                                <ThemedText style={styles.cardPrice}>
                                                    Rp {typeof item.harga === 'number'
                                                        ? item.harga.toLocaleString('id-ID')
                                                        : item.harga}
                                                </ThemedText>
                                                <ThemedText style={styles.priceUnit}>/bulan</ThemedText>
                                            </View>
                                        )}

                                        {/* Address */}
                                        {item.alamat && (
                                            <View style={styles.infoRow}>
                                                <Ionicons name="location" size={16} color="#666" />
                                                <ThemedText style={styles.cardInfo} numberOfLines={2}>
                                                    {item.alamat}
                                                </ThemedText>
                                            </View>
                                        )}

                                        {/* Facilities */}
                                        {item.detail && (
                                            <View style={styles.infoRow}>
                                                <Ionicons name="list" size={16} color="#666" />
                                                <ThemedText style={styles.cardDetail} numberOfLines={2}>
                                                    {item.detail}
                                                </ThemedText>
                                            </View>
                                        )}

                                        {/* Contact */}
                                        {item.nomor && (
                                            <View style={styles.contactRow}>
                                                <View style={styles.infoRow}>
                                                    <Ionicons name="call" size={16} color="#666" />
                                                    <ThemedText style={styles.cardNomor}>
                                                        {item.nomor}
                                                    </ThemedText>
                                                </View>
                                                <View style={styles.contactActions}>
                                                    <TouchableOpacity 
                                                        style={styles.miniButton}
                                                        onPress={() => handleCall(item.nomor)}
                                                    >
                                                        <Ionicons name="call" size={16} color="#2196F3" />
                                                    </TouchableOpacity>
                                                    <TouchableOpacity 
                                                        style={styles.miniButton}
                                                        onPress={() => handleWhatsApp(item.nomor)}
                                                    >
                                                        <Ionicons name="logo-whatsapp" size={16} color="#25D366" />
                                                    </TouchableOpacity>
                                                </View>
                                            </View>
                                        )}
                                    </TouchableOpacity>

                                    {/* Action Buttons */}
                                    <View style={styles.actionButtons}>
                                        <TouchableOpacity
                                            style={[styles.actionBtn, styles.mapsBtn]}
                                            onPress={() => handlePress(item.coordinates)}
                                        >
                                            <Ionicons name="navigate" size={18} color="#fff" />
                                            <ThemedText style={styles.btnText}>Rute</ThemedText>
                                        </TouchableOpacity>

                                        <TouchableOpacity
                                            style={[styles.actionBtn, styles.editBtn]}
                                            onPress={() => handleEdit(item)}
                                        >
                                            <Ionicons name="create" size={18} color="#fff" />
                                            <ThemedText style={styles.btnText}>Edit</ThemedText>
                                        </TouchableOpacity>

                                        <TouchableOpacity
                                            style={[styles.actionBtn, styles.deleteBtn]}
                                            onPress={() => handleDelete(item.id)}
                                        >
                                            <Ionicons name="trash" size={18} color="#fff" />
                                            <ThemedText style={styles.btnText}>Hapus</ThemedText>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            );
                        }}
                    />
                ) : (
                    <ThemedView style={styles.noDataContainer}>
                        <Ionicons name="search-off" size={64} color="#ccc" />
                        <ThemedText style={styles.noDataTitle}>
                            {query ? "Tidak Ada Hasil" : "Belum Ada Data"}
                        </ThemedText>
                        <ThemedText style={styles.noDataText}>
                            {query 
                                ? "Coba kata kunci lain untuk pencarian" 
                                : "Mulai tambahkan kost untuk melihat daftar"}
                        </ThemedText>
                        {!query && (
                            <TouchableOpacity 
                                style={styles.addKostButton}
                                onPress={() => router.push('/forminputlocation')}
                            >
                                <Ionicons name="add-circle" size={20} color="#fff" />
                                <ThemedText style={styles.addKostText}>Tambah Kost</ThemedText>
                            </TouchableOpacity>
                        )}
                    </ThemedView>
                )}
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    page: {
        flex: 1,
        paddingTop: 45,
        backgroundColor: "#f0f4f8",
    },

    safe: {
        flex: 1,
    },

    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f0f4f8",
    },

    loadingText: {
        marginTop: 12,
        color: "#666",
        fontSize: 14,
    },

    header: {
        backgroundColor: "#fff",
        paddingTop: 16,
        paddingBottom: 12,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        elevation: 4,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },

    headerTop: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        marginBottom: 16,
    },

    headerTitle: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#185da1",
    },

    headerSubtitle: {
        fontSize: 14,
        color: "#666",
        marginTop: 2,
    },

    searchWrapper: {
        paddingHorizontal: 20,
        marginBottom: 12,
    },

    searchInner: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#f8fafc",
        paddingVertical: 5,
        paddingHorizontal: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#e2e8f0",
    },

    searchInput: {
        flex: 1,
        marginLeft: 10,
        fontSize: 15,
        color: "#333",
    },

    clearButton: {
        marginLeft: 8,
        padding: 4,
        backgroundColor: "#e2e8f0",
        borderRadius: 20,
    },

    filterContainer: {
        paddingHorizontal: 20,
    },

    filterChip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: "#f8fafc",
        marginRight: 8,
        borderWidth: 1,
        borderColor: "#e2e8f0",
    },

    filterChipActive: {
        backgroundColor: "#185da1",
        borderColor: "#185da1",
    },

    filterText: {
        fontSize: 13,
        fontWeight: "600",
        color: "#666",
    },

    filterTextActive: {
        color: "#fff",
    },

    listContent: {
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 40,
    },

    card: {
        backgroundColor: "#fff",
        marginBottom: 16,
        padding: 16,
        borderRadius: 20,
        elevation: 3,
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 12,
        position: "relative",
    },

    categoryBadge: {
        position: "absolute",
        top: 16,
        right: 16,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 12,
        gap: 4,
        elevation: 2,
    },

    categoryText: {
        color: "#fff",
        fontSize: 11,
        fontWeight: "700",
        textTransform: "uppercase",
    },

    availabilityBadge: {
        position: "absolute",
        top: 16,
        left: 16,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 12,
        gap: 4,
    },

    availabilityText: {
        fontSize: 11,
        fontWeight: "600",
    },

    cardTitle: {
        fontSize: 18,
        fontWeight: "700",
        marginBottom: 8,
        marginTop: 32,
        color: "#1a1a1a",
    },

    ratingRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        marginBottom: 8,
    },

    ratingText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#666",
    },

    priceContainer: {
        flexDirection: "row",
        alignItems: "baseline",
        marginBottom: 12,
    },

    cardPrice: {
        fontSize: 20,
        color: "#185da1",
        fontWeight: "700",
    },

    priceUnit: {
        fontSize: 14,
        color: "#666",
        marginLeft: 4,
    },

    infoRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginBottom: 8,
        gap: 8,
    },

    cardInfo: {
        flex: 1,
        fontSize: 14,
        color: "#555",
        lineHeight: 20,
    },

    cardDetail: {
        flex: 1,
        fontSize: 13,
        color: "#666",
        fontStyle: "italic",
        lineHeight: 18,
    },

    contactRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 4,
    },

    cardNomor: {
        fontSize: 14,
        color: "#185da1",
        fontWeight: "600",
    },

    contactActions: {
        flexDirection: "row",
        gap: 8,
    },

    miniButton: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: "#f8fafc",
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
        borderColor: "#e2e8f0",
    },

    actionButtons: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 16,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: "#f0f0f0",
        gap: 8,
    },

    actionBtn: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 10,
        borderRadius: 12,
        gap: 6,
        elevation: 2,
    },

    mapsBtn: {
        backgroundColor: "#185da1",
        paddingHorizontal: 8,
        paddingVertical: 8,
    },

    editBtn: {
        backgroundColor: "#FFA500",
        paddingHorizontal: 8,
        paddingVertical: 8,
    },

    deleteBtn: {
        backgroundColor: "#FF4B4B",
        paddingHorizontal: 8,
        paddingVertical: 8,
    },

    btnText: {
        color: "#fff",
        fontSize: 13,
        fontWeight: "600",
    },

    noDataContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 40,
    },

    noDataTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#333",
        marginTop: 16,
        marginBottom: 8,
    },

    noDataText: {
        fontSize: 14,
        color: "#666",
        textAlign: "center",
        lineHeight: 20,
    },

    addKostButton: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        backgroundColor: "#185da1",
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 12,
        marginTop: 20,
        elevation: 3,
    },

    addKostText: {
        color: "#fff",
        fontSize: 15,
        fontWeight: "600",
    },
});