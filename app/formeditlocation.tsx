import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { initializeApp } from "firebase/app";
import { getDatabase, ref, update } from "firebase/database";
import React, { useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Image } from "react-native";


const App = () => {
    const router = useRouter();
    const params = useLocalSearchParams();

    const {
        id,
        name: initialName,
        coordinates: initialCoordinates,
        accuration: initialAccuration,
        alamat: initialAlamat,
        harga: initialHarga,
        detail: initialDetail,
        nomor: initialNomor,
        kategori: initialKategori,
        ketersediaan: initialKetersediaan,
        rating: initialRating
    } = params;

    const [name, setName] = useState(initialName || '');
    const [location, setLocation] = useState(initialCoordinates || '');
    const [accuration, setAccuration] = useState(initialAccuration || '');
    const [alamat, setAlamat] = useState(initialAlamat || '');
    const [harga, setHarga] = useState(String(initialHarga || ''));
    const [detail, setDetail] = useState(initialDetail || '');
    const [nomor, setNomor] = useState(initialNomor || '');
    const [kategori, setKategori] = useState(initialKategori || '');
    const [ketersediaan, setKetersediaan] = useState(initialKetersediaan || '');
    const [rating, setRating] = useState(initialRating ? Number(initialRating) : 0);
    const [isLoadingLocation, setIsLoadingLocation] = useState(false);

    // Get current location
    const getCoordinates = async () => {
        setIsLoadingLocation(true);
        try {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                Alert.alert('❌ Akses Ditolak', 'Izin lokasi diperlukan untuk fitur ini');
                setIsLoadingLocation(false);
                return;
            }
            let loc = await Location.getCurrentPositionAsync({});
            const coords = loc.coords.latitude + ',' + loc.coords.longitude;
            setLocation(coords);

            const accuracy = loc.coords.accuracy;
            setAccuration(accuracy.toFixed(2) + ' m');
            Alert.alert('✅ Berhasil', 'Lokasi berhasil diperbarui!');
        } catch (error) {
            Alert.alert('❌ Error', 'Gagal mengambil lokasi');
            console.error(error);
        } finally {
            setIsLoadingLocation(false);
        }
    };

    // Firebase config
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

    // Handle update
    const handleUpdate = () => {
        // Validasi
        if (!name || !alamat || !harga || !kategori || !ketersediaan || !location || !nomor) {
            Alert.alert('⚠️ Data Tidak Lengkap', 'Mohon isi semua field yang diperlukan');
            return;
        }

        if (!id) {
            Alert.alert("❌ Error", "ID lokasi tidak ditemukan.");
            return;
        }

        const pointRef = ref(db, `points/${id}`);

        update(pointRef, {
            name: name,
            coordinates: location,
            accuration: accuration,
            alamat: alamat,
            harga: Number(harga),
            detail: detail,
            nomor: nomor,
            kategori: kategori,
            ketersediaan: ketersediaan,
            rating: rating > 0 ? rating : 4.0,
            updatedAt: new Date().toISOString(),
        })
            .then(() => {
                Alert.alert('✅ Berhasil', 'Data kost berhasil diperbarui!', [
                    { text: 'OK', onPress: () => router.back() }
                ]);
            })
            .catch((e) => {
                console.error("Error updating data: ", e);
                Alert.alert("❌ Error", "Gagal memperbarui data");
            });
    };

    const getCategoryColor = (cat: string) => {
        switch (cat) {
            case 'Putra': return '#2196F3';
            case 'Putri': return '#E91E63';
            case 'Campur': return '#9C27B0';
            case 'Eksklusif': return '#FF6B35';
            case 'Harian': return '#00C853';
            default: return '#185da1';
        }
    };

    return (
        <SafeAreaProvider style={{ backgroundColor: '#f0f4f8' }}>
            <SafeAreaView style={{ flex: 1 }}>
                <Stack.Screen
                    options={{
                        title: 'Edit Data Kost',
                        headerStyle: { backgroundColor: '#185da1' },
                        headerTintColor: '#fff',
                        headerTitleStyle: { fontWeight: 'bold' },
                    }}
                />

                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ padding: 16 }}
                >
                    {/* Header Card */}
                    <View style={styles.headerCard}>
                        <View style={styles.iconContainer}>
                            <Image
                                source={require("@/assets/images/logo.png")}
                                style={{ width: 80, height: 80, resizeMode: "contain" }}
                            />
                        </View>
                        <Text style={styles.heading}>Edit Data Kost</Text>
                        <Text style={styles.subheading}>
                            Perbarui informasi kost dengan detail terbaru
                        </Text>
                    </View>

                    {/* Form Card */}
                    <View style={styles.card}>
                        {/* Nama */}
                        <View style={styles.inputGroup}>
                            <View style={styles.labelRow}>
                                <Ionicons name="business" size={18} color="#185da1" />
                                <Text style={styles.inputTitle}>Nama Kost</Text>
                                <Text style={styles.required}>*</Text>
                            </View>
                            <TextInput
                                style={styles.input}
                                placeholder='Contoh: Kost Melati Residence'
                                value={name}
                                onChangeText={setName}
                                placeholderTextColor="#94a3b8"
                            />
                        </View>

                        {/* Alamat */}
                        <View style={styles.inputGroup}>
                            <View style={styles.labelRow}>
                                <Ionicons name="location" size={18} color="#185da1" />
                                <Text style={styles.inputTitle}>Alamat Lengkap</Text>
                                <Text style={styles.required}>*</Text>
                            </View>
                            <TextInput
                                style={[styles.input, styles.textArea]}
                                placeholder="Jl. Nama Jalan No.XX, Kelurahan, Kecamatan, Kota"
                                value={alamat}
                                onChangeText={setAlamat}
                                multiline
                                numberOfLines={3}
                                placeholderTextColor="#94a3b8"
                            />
                        </View>

                        {/* Harga */}
                        <View style={styles.inputGroup}>
                            <View style={styles.labelRow}>
                                <Ionicons name="cash" size={18} color="#185da1" />
                                <Text style={styles.inputTitle}>Harga per Bulan (Rp)</Text>
                                <Text style={styles.required}>*</Text>
                            </View>
                            <TextInput
                                style={styles.input}
                                placeholder="Contoh: 1500000"
                                keyboardType="numeric"
                                value={harga}
                                onChangeText={setHarga}
                                placeholderTextColor="#94a3b8"
                            />
                            {harga && (
                                <Text style={styles.hintText}>
                                    Rp {Number(harga).toLocaleString('id-ID')}
                                </Text>
                            )}
                        </View>

                        {/* Kategori */}
                        <View style={styles.inputGroup}>
                            <View style={styles.labelRow}>
                                <Ionicons name="people" size={18} color="#185da1" />
                                <Text style={styles.inputTitle}>Kategori Kost</Text>
                                <Text style={styles.required}>*</Text>
                            </View>
                            <View style={[styles.pickerContainer, kategori && { borderColor: getCategoryColor(kategori), borderWidth: 2 }]}>
                                <RNPickerSelect
                                    onValueChange={(value) => setKategori(value)}
                                    items={[
                                        { label: 'Putra', value: 'Putra' },
                                        { label: 'Putri', value: 'Putri' },
                                        { label: 'Campur', value: 'Campur' },
                                        { label: 'Eksklusif', value: 'Eksklusif' },
                                        { label: 'Harian', value: 'Harian' },
                                    ]}
                                    placeholder={{ label: 'Pilih kategori kost...', value: null }}
                                    style={pickerSelectStyles}
                                    value={kategori}
                                />
                            </View>
                            {kategori && (
                                <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(kategori) }]}>
                                    <Text style={styles.categoryBadgeText}>✓ {kategori}</Text>
                                </View>
                            )}
                        </View>

                        {/* Ketersediaan */}
                        <View style={styles.inputGroup}>
                            <View style={styles.labelRow}>
                                <Ionicons name="checkmark-circle" size={18} color="#185da1" />
                                <Text style={styles.inputTitle}>Ketersediaan Kamar</Text>
                                <Text style={styles.required}>*</Text>
                            </View>
                            <View style={styles.pickerContainer}>
                                <RNPickerSelect
                                    onValueChange={(value) => setKetersediaan(value)}
                                    items={[
                                        { label: 'Tersedia', value: 'Tersedia' },
                                        { label: 'Penuh', value: 'Penuh' },
                                    ]}
                                    placeholder={{ label: 'Pilih status ketersediaan...', value: null }}
                                    style={pickerSelectStyles}
                                    value={ketersediaan}
                                />
                            </View>
                        </View>

                        {/* Detail Kost */}
                        <View style={styles.inputGroup}>
                            <View style={styles.labelRow}>
                                <Ionicons name="document-text" size={18} color="#185da1" />
                                <Text style={styles.inputTitle}>Detail & Fasilitas</Text>
                            </View>
                            <TextInput
                                style={[styles.input, styles.textArea]}
                                placeholder="Contoh: Kamar mandi dalam, AC, WiFi, Kasur, Lemari, Dapur bersama, Parkir motor, dll..."
                                value={detail}
                                onChangeText={setDetail}
                                multiline
                                numberOfLines={4}
                                placeholderTextColor="#94a3b8"
                            />
                        </View>

                        {/* Nomor Kontak */}
                        <View style={styles.inputGroup}>
                            <View style={styles.labelRow}>
                                <Ionicons name="call" size={18} color="#185da1" />
                                <Text style={styles.inputTitle}>Nomor WhatsApp/Telepon</Text>
                                <Text style={styles.required}>*</Text>
                            </View>
                            <TextInput
                                style={styles.input}
                                placeholder="Contoh: 081234567890"
                                keyboardType="phone-pad"
                                value={nomor}
                                onChangeText={setNomor}
                                placeholderTextColor="#94a3b8"
                            />
                        </View>

                        {/* Koordinat */}
                        <View style={styles.inputGroup}>
                            <View style={styles.labelRow}>
                                <Ionicons name="navigate" size={18} color="#185da1" />
                                <Text style={styles.inputTitle}>Koordinat GPS</Text>
                                <Text style={styles.required}>*</Text>
                            </View>
                            <TextInput
                                style={styles.input}
                                placeholder="Contoh: -7.770406, 110.395252"
                                value={location}
                                onChangeText={setLocation}
                                placeholderTextColor="#94a3b8"
                                editable={!isLoadingLocation}
                            />
                        </View>

                        {/* Akurasi */}
                        <View style={styles.inputGroup}>
                            <View style={styles.labelRow}>
                                <Ionicons name="radio" size={18} color="#185da1" />
                                <Text style={styles.inputTitle}>Akurasi GPS</Text>
                            </View>
                            <TextInput
                                style={styles.input}
                                placeholder="Otomatis terisi saat ambil lokasi"
                                value={accuration}
                                editable={false}
                                placeholderTextColor="#94a3b8"
                            />
                        </View>

                        {/* Rating */}
                        <View style={styles.inputGroup}>
                            <View style={styles.labelRow}>
                                <Ionicons name="star" size={18} color="#185da1" />
                                <Text style={styles.inputTitle}>Rating Kost</Text>
                            </View>
                            <View style={styles.ratingContainer}>
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <TouchableOpacity
                                        key={star}
                                        onPress={() => setRating(star)}
                                        activeOpacity={0.7}
                                    >
                                        <Ionicons
                                            name={star <= rating ? 'star' : 'star-outline'}
                                            size={40}
                                            color={star <= rating ? '#FFD700' : '#cbd5e1'}
                                        />
                                    </TouchableOpacity>
                                ))}
                            </View>
                            {rating > 0 && (
                                <Text style={styles.ratingText}>
                                    Rating: {rating} dari 5 ⭐
                                </Text>
                            )}
                        </View>

                        {/* Tombol Get Location */}
                        <TouchableOpacity
                            style={[styles.locationButton, isLoadingLocation && styles.buttonDisabled]}
                            onPress={getCoordinates}
                            disabled={isLoadingLocation}
                            activeOpacity={0.8}
                        >
                            <Ionicons name="location" size={20} color="#fff" />
                            <Text style={styles.buttonText}>
                                {isLoadingLocation ? 'Mengambil Lokasi...' : 'Perbarui Lokasi'}
                            </Text>
                        </TouchableOpacity>

                        {location && (
                            <View style={styles.successInfo}>
                                <Ionicons name="checkmark-circle" size={20} color="#00C853" />
                                <Text style={styles.successText}>Koordinat tersimpan</Text>
                            </View>
                        )}

                        {/* Info Box */}
                        <View style={styles.infoBox}>
                            <Ionicons name="information-circle" size={20} color="#185da1" />
                            <Text style={styles.infoText}>
                                Pastikan semua data sudah benar sebelum menyimpan perubahan
                            </Text>
                        </View>
                    </View>

                    {/* Action Buttons */}
                    <View style={styles.actionButtons}>
                        <TouchableOpacity
                            style={styles.cancelButton}
                            onPress={() => router.back()}
                            activeOpacity={0.8}
                        >
                            <Ionicons name="close-circle" size={20} color="#666" />
                            <Text style={styles.cancelButtonText}>Batal</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.saveButton}
                            onPress={handleUpdate}
                            activeOpacity={0.8}
                        >
                            <Ionicons name="checkmark-circle" size={20} color="#fff" />
                            <Text style={styles.buttonText}>Simpan Perubahan</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Footer Space */}
                    <View style={{ height: 20 }} />
                </ScrollView>
            </SafeAreaView>
        </SafeAreaProvider>
    );
};

const styles = StyleSheet.create({
    headerCard: {
        backgroundColor: 'white',
        padding: 24,
        borderRadius: 20,
        marginBottom: 16,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
    },

    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#e3f2fd',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },

    card: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
        marginBottom: 16,
    },

    heading: {
        fontSize: 24,
        fontWeight: '700',
        marginBottom: 8,
        color: '#185da1',
        textAlign: 'center'
    },

    subheading: {
        fontSize: 14,
        color: '#64748b',
        textAlign: 'center',
        lineHeight: 20,
    },

    inputGroup: {
        marginBottom: 20,
    },

    labelRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },

    inputTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1e293b',
        marginLeft: 8,
    },

    required: {
        color: '#ef4444',
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 4,
    },

    input: {
        height: 48,
        borderWidth: 1.5,
        borderColor: '#cbd5e1',
        paddingHorizontal: 14,
        backgroundColor: '#f8fafc',
        borderRadius: 12,
        fontSize: 15,
        color: '#1e293b',
    },

    textArea: {
        height: 100,
        paddingTop: 12,
        textAlignVertical: 'top',
    },

    hintText: {
        marginTop: 6,
        fontSize: 13,
        color: '#185da1',
        fontWeight: '600',
    },

    pickerContainer: {
        borderWidth: 1.5,
        borderColor: '#cbd5e1',
        borderRadius: 12,
        backgroundColor: '#f8fafc',
        overflow: 'hidden',
    },

    categoryBadge: {
        marginTop: 8,
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 20,
        alignSelf: 'flex-start',
    },

    categoryBadgeText: {
        color: '#fff',
        fontSize: 13,
        fontWeight: '600',
    },

    locationButton: {
        marginTop: 8,
        paddingVertical: 10,
        backgroundColor: '#00C853',
        borderRadius: 12,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 8,
        elevation: 3,
        shadowColor: '#00C853',
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },

    buttonDisabled: {
        opacity: 0.6,
    },

    successInfo: {
        marginTop: 12,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#e8f5e9',
        padding: 12,
        borderRadius: 10,
        gap: 8,
    },

    successText: {
        color: '#00C853',
        fontWeight: '600',
        fontSize: 14,
    },

    infoBox: {
        marginTop: 16,
        flexDirection: 'row',
        backgroundColor: '#e3f2fd',
        padding: 12,
        borderRadius: 10,
        gap: 8,
        alignItems: 'flex-start',
    },

    infoText: {
        flex: 1,
        color: '#185da1',
        fontSize: 13,
        lineHeight: 18,
    },

    ratingContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        gap: 12,
        marginVertical: 12,
        paddingHorizontal: 4,
    },

    ratingText: {
        marginTop: 8,
        fontSize: 14,
        fontWeight: '600',
        color: '#185da1',
    },

    actionButtons: {
        flexDirection: 'row',
        gap: 12,
    },

    cancelButton: {
        flex: 1,
        paddingVertical: 10,
        backgroundColor: '#fff',
        borderRadius: 12,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 8,
        borderWidth: 2,
        borderColor: '#e2e8f0',
    },

    cancelButtonText: {
        color: '#666',
        fontSize: 16,
        fontWeight: '600',
    },

    saveButton: {
        flex: 2,
        paddingVertical: 10,
        backgroundColor: '#185da1',
        borderRadius: 12,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 8,
        elevation: 4,
        shadowColor: '#185da1',
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },

    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
});

const pickerSelectStyles = StyleSheet.create({
    inputIOS: {
        paddingVertical: 14,
        paddingHorizontal: 14,
        fontSize: 15,
        color: '#1e293b',
    },
    inputAndroid: {
        paddingVertical: 10,
        paddingHorizontal: 14,
        fontSize: 15,
        color: '#1e293b',
    },
    placeholder: {
        color: '#94a3b8',
    },
});

export default App;