/**
 * Data Master & Konfigurasi Sistem Absensi SMPN 4 Tarogong Kidul
 */

export const defaultSchoolLocation = {
  name: "Kampus SMPN 4 Tarogong Kidul",
  address: "Jl. Merdeka, Haurpanggung, Tarogong Kidul, Garut",
  latitude: -7.20562,
  longitude: 107.89248,
  defaultRadiusMeters: 50,
};

export const classRooms = [
  { id: "7-A", name: "Kelas VII-A", level: "7", desc: "Kelas VII-A (Digital Inovatif)" },
  { id: "8-B", name: "Kelas VIII-B", level: "8", desc: "Kelas VIII-B (Sains & Riset)" },
  { id: "9-C", name: "Kelas IX-C", level: "9", desc: "Kelas IX-C (Teknologi & Literasi)" },
];

export const subjectsAttendanceList = [
  "Ilmu Pengetahuan Alam (IPA)",
  "Matematika",
  "Informatika & Komputasi",
  "Bahasa Indonesia",
  "Bahasa Inggris",
  "Ilmu Pengetahuan Sosial (IPS)",
];

export const initialStudentsByClass = {
  "7-A": [
    { id: "7a-01", nisn: "0098231001", name: "Aditya Pratama Putra", gender: "L" },
    { id: "7a-02", nisn: "0098231002", name: "Alya Nurul Ramadhani", gender: "P" },
    { id: "7a-03", nisn: "0098231003", name: "Bagas Surya Wijaya", gender: "L" },
    { id: "7a-04", nisn: "0098231004", name: "Cantika Putri Andini", gender: "P" },
    { id: "7a-05", nisn: "0098231005", name: "Daffa Rizky Ramadhan", gender: "L" },
    { id: "7a-06", nisn: "0098231006", name: "Fathimah Az-Zahra", gender: "P" },
    { id: "7a-07", nisn: "0098231007", name: "Gilang Fauzan Permana", gender: "L" },
    { id: "7a-08", nisn: "0098231008", name: "Hafizah Khairunnisa", gender: "P" },
    { id: "7a-09", nisn: "0098231009", name: "Irfan Maulana Hakim", gender: "L" },
    { id: "7a-10", nisn: "0098231010", name: "Keisha Olivia Salsabila", gender: "P" },
  ],
  "8-B": [
    { id: "8b-01", nisn: "0087122001", name: "Ahmad Fauzi Hidayat", gender: "L" },
    { id: "8b-02", nisn: "0087122002", name: "Annisa Rahmawati", gender: "P" },
    { id: "8b-03", nisn: "0087122003", name: "Bima Arya Sena", gender: "L" },
    { id: "8b-04", nisn: "0087122004", name: "Clarissa Dewi", gender: "P" },
    { id: "8b-05", nisn: "0087122005", name: "Dimas Anggara", gender: "L" },
    { id: "8b-06", nisn: "0087122006", name: "Faradilla Safira", gender: "P" },
    { id: "8b-07", nisn: "0087122007", name: "Ilham Ramadhani", gender: "L" },
    { id: "8b-08", nisn: "0087122008", name: "Nabila Syahrani", gender: "P" },
    { id: "8b-09", nisn: "0087122009", name: "Reza Mahendra", gender: "L" },
    { id: "8b-10", nisn: "0087122010", name: "Zaskia Aurelia", gender: "P" },
  ],
  "9-C": [
    { id: "9c-01", nisn: "0076013001", name: "Alif Akbar Nugraha", gender: "L" },
    { id: "9c-02", nisn: "0076013002", name: "Bella Safitri", gender: "P" },
    { id: "9c-03", nisn: "0076013003", name: "Danu Tirta Kusuma", gender: "L" },
    { id: "9c-04", nisn: "0076013004", name: "Eka Wulandari", gender: "P" },
    { id: "9c-05", nisn: "0076013005", name: "Farhan Maulana", gender: "L" },
    { id: "9c-06", nisn: "0076013006", name: "Gita Larasati", gender: "P" },
    { id: "9c-07", nisn: "0076013007", name: "Haris Fadillah", gender: "L" },
    { id: "9c-08", nisn: "0076013008", name: "Intan Permatasari", gender: "P" },
    { id: "9c-09", nisn: "0076013009", name: "Kevin Ardiansyah", gender: "L" },
    { id: "9c-10", nisn: "0076013010", name: "Syifa Kamila", gender: "P" },
  ]
};
