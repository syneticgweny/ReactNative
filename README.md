# 🏡 KostHub — Aplikasi Pencarian & Manajemen Kost

KostHub adalah aplikasi mobile berbasis React Native yang dirancang untuk mempermudah pencarian dan pengelolaan kost di Indonesia. Aplikasi ini menyediakan fitur pencarian kost, input/edit data kost, serta visualisasi lokasi kost dalam peta interaktif menggunakan Leaflet dan Google Maps. Data kost tersimpan secara real-time menggunakan Firebase Realtime Database.

---

## 📌 Deskripsi Produk

KostHub berfungsi sebagai platform digital yang menghubungkan pencari kost dengan pemilik kost. Pengguna dapat mencari kost berdasarkan lokasi, jenis, harga, dan fasilitas. Pemilik kost dapat menambah, mengedit, dan menghapus data kapan saja. Aplikasi ini menampilkan lokasi melalui peta interaktif sehingga memudahkan pengguna menemukan titik kost secara akurat.

---

## 🧩 Komponen Pembangun Produk

### **1. Frontend**
- React Native (Expo)
- TypeScript
- React Navigation
- React Native Maps (Google Maps)
- WebView (Leaflet Map)
- Reusable UI Components

### **2. Backend**
- Firebase Realtime Database

### **3. Peta & Visualisasi**
- Leaflet.js (via WebView)
- react-native-maps

### **4. Arsitektur**
- 3-Layer Architecture  
  - Presentation Layer  
  - Business Logic Layer  
  - Data Layer  

---

## 🗂️ Sumber Data

1. Titik koordinat kost diperoleh dari Google Maps  
2. Informasi harga, fasilitas, dan kontak diambil dari grup Facebook Kost  

---

# 📸 Tangkapan Layar Aplikasi

## 🏠 Halaman Beranda
<div style="display: flex; gap: 10px;">
  <img src="assets/images/home1.jpg" width="30%" />
  <img src="assets/images/home2.jpg" width="30%" />
  <img src="assets/images/home3.jpg" width="30%" />
</div>

---

## 📄 Tentang KostHub
<div style="display: flex; gap: 10px;">
  <img src="assets/images/tentang1.jpg" width="30%" />
  <img src="assets/images/tentang2.jpg" width="30%" />
</div>

---

## 📄 Detail Kost
<div style="display: flex; gap: 10px;">
  <img src="assets/images/detail1.jpg" width="30%" />
</div>

---

## 🗺️ Tampilan Peta Kost
<div style="display: flex; gap: 10px;">
  <img src="assets/images/maps.jpg" width="30%" />
</div>

---

## 📝 Form Input Kost
<div style="display: flex; gap: 10px;">
  <img src="assets/images/input1.jpg" width="30%" />
  <img src="assets/images/input2.jpg" width="30%" />
  <img src="assets/images/input3.jpg" width="30%" />
</div>

---

## 📝 Form Edit Kost
<div style="display: flex; gap: 10px;">
  <img src="assets/images/edit1.jpg" width="30%" />
  <img src="assets/images/edit2.jpg" width="30%" />
  <img src="assets/images/edit3.jpg" width="30%" />
</div>

---

# 🎯 Status Pengembangan

Fitur yang sudah tersedia:
- Pencarian kost  
- Input & edit data  
- Hapus kost  
- Tampilkan peta (Leaflet & Google Maps)  
- Filter kost berdasarkan kategori  
- Detail kost  

---

# 📦 Cara Install & Menjalankan

```bash
# Clone repository
git clone https://github.com/username/KostHub.git

# Masuk folder project
cd KostHub

# Install dependencies
npm install

# Jalankan aplikasi
npx expo start
