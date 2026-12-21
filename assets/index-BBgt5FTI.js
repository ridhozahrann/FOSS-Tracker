(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))r(e);new MutationObserver(e=>{for(const o of e)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&r(l)}).observe(document,{childList:!0,subtree:!0});function n(e){const o={};return e.integrity&&(o.integrity=e.integrity),e.referrerPolicy&&(o.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?o.credentials="include":e.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(e){if(e.ep)return;e.ep=!0;const o=n(e);fetch(e.href,o)}})();const E=[{slug:"ringan-minim-bloat",title:"Aplikasi Esensial Ringan & Minim Bloat",subtitle:"Cocok untuk ponsel RAM 3–4 GB, perangkat lama, atau pengguna yang mengutamakan kecepatan instan.",audience:"Ponsel RAM kecil & pengguna harian",editorialNote:"Semua aplikasi dalam daftar ini berukuran ringkas (mayoritas di bawah 13 MB), bebas pelacak latar belakang, dan tidak meminta izin yang tidak relevan dengan fungsinya.",appSlugs:["markor","aegis-authenticator","auxio","fossify-file-manager","canta","mj-pdf","netguard","newpipe","heliboard"]},{slug:"alternatif-harian-privat",title:"Alternatif Aplikasi Harian yang Lebih Privat",subtitle:"Menggantikan layanan bawaan populer (Chrome, Maps, YouTube, Gmail, Authenticator) tanpa kehilangan kenyamanan.",audience:"Pengguna harian sadar privasi",editorialNote:"Setiap pilihan di sini masih aktif menerima pembaruan keamanan dan dapat langsung menggantikan aplikasi komersial yang sarat iklan atau pengumpulan data.",appSlugs:["cromite","fennec","organic-maps","newpipe","thunderbird-android","rethinkdns","fossify-gallery","keepassdx","aegis-authenticator"]},{slug:"aktif-diperbarui-tahun-ini",title:"Aplikasi Open-Source yang Aktif Diperbarui Tahun Ini",subtitle:"Proyek dengan ritme rilis teratur, respons issue cepat, dan kompatibel penuh dengan Android terbaru.",audience:"Power user & pemantau rilis FOSS",editorialNote:"Dipilih berdasarkan rekam jejak rilis dalam 30 hari terakhir, kelengkapan changelog, serta ketersediaan aset APK resmi yang siap dipasang.",appSlugs:["obtainium","localsend","canta","image-toolbox","breezy-weather","seal","syncthing-fork","kvaesitso"]},{slug:"starter-pack-hp-baru",title:"Starter Pack HP Baru & Toolkit Power User",subtitle:"Kombinasi aplikasi pondasi begitu menyalakan ponsel Android baru tanpa perlu bergantung penuh pada Play Store.",audience:"Pengguna baru Android FOSS & kurator",editorialNote:"Mulai dari Obtainium untuk melacak pembaruan APK otomatis, Canta untuk bersih-bersih bloatware, LocalSend untuk pindah data, hingga utilitas harian.",appSlugs:["obtainium","droid-ify","canta","localsend","kde-connect","fossify-file-manager","oss-document-scanner","heliboard","vlc"]}],L="2026-12-08",O=[{id:"utilitas",label:"Utilitas",description:"Alat bantu harian, pengelola berkas, cuaca, peta, dan pembaruan aplikasi."},{id:"media",label:"Media",description:"Pemutar video, musik, podcast, pengunduh media, dan galeri bebas pelacakan."},{id:"produktivitas",label:"Produktivitas",description:"Pemindai dokumen, olah gambar, PDF, sinkronisasi berkas, dan email."},{id:"privasi-keamanan",label:"Privasi & Keamanan",description:"Otentikator 2FA, peramban aman, DNS terenkripsi, dan firewall tanpa root."},{id:"kustomisasi",label:"Kustomisasi",description:"Papan ketik privat dan peluncur layar beranda ringan."},{id:"pendidikan-catatan",label:"Pendidikan & Catatan",description:"Catatan tulisan tangan, markdown luring, dan kartu hafalan."}],ba=["GPL-3.0","Apache-2.0","MIT","MPL-2.0","AGPL-3.0","LGPL-3.0","BSD-3-Clause"],W=[{slug:"newpipe",name:"NewPipe",repo:"TeamNewPipe/NewPipe",packageId:"org.schabi.newpipe",curated:!0,category:"media",status:"aktif",license:"GPL-3.0",apkSizeMb:11.4,apkDirect:!0,apkArchNote:"Universal APK (armeabi-v7a, arm64-v8a)",fdroidUrl:"https://f-droid.org/packages/org.schabi.newpipe/",izzyUrl:"https://apt.izzysoft.de/fdroid/index/apk/org.schabi.newpipe",latestVersion:"v0.27.8",latestReleaseDate:"2026-11-29",lastCommitDate:"2026-12-06",stars:33400,recentMomentum:"+19% / 90h",activitySeries:[6,8,5,9,7,10,8,9,11,8,12,10],issueHealth:{open:612,closed90d:184,medianResponseDays:3},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Klien streaming YouTube ringan tanpa iklan, tanpa akun Google, dan mendukung putar latar.",summary10s:{fungsi:"Menonton dan mengunduh video maupun audio YouTube tanpa layanan Google Play Services atau iklan.",cocokUntuk:"Pengguna harian yang ingin menonton YouTube dengan baterai lebih hemat, mode pop-up, dan langganan lokal.",catatan:"Daftar langganan disimpan lokal (ekspor rutin ke JSON agar aman); sesekali butuh pembaruan cepat saat YouTube mengubah pemutarnya."},features:["Pemutaran latar belakang (background audio) saat layar mati.","Mode Picture-in-Picture mengambang untuk multitasking.","Unduh video atau audio MP3/M4A langsung ke penyimpanan ponsel.","Langganan saluran dan riwayat tontonan 100% tersimpan secara luring.","Mendukung SoundCloud, PeerTube, dan Bandcamp dalam satu aplikasi."],alternatives:["YouTube","YouTube Music","YouTube Vanced","VidMate"],keywords:["nonton youtube tanpa iklan","unduh video","unduh audio","putar latar","streaming ringan","hemat kuota"],releases:[{version:"v0.27.8",date:"2026-11-29",sizeMb:11.4,notes:["Perbaikan ekstraktor pemutaran YouTube untuk resolusi 1080p60 dan streaming langsung.","Pembaruan kontrol pemutar latar belakang pada Android 15 & 16."]},{version:"v0.27.7",date:"2026-10-14",sizeMb:11.2,notes:["Dukungan bab video (chapters) lebih presisi pada antrean putar.","Pengurangan penggunaan RAM saat menggulir daftar langganan besar."]},{version:"v0.27.6",date:"2026-08-22",sizeMb:11.1,notes:["Opsi impor langganan Google Takeout yang diperbaiki.","Peningkatan stabilitas pengunduhan audio Opus."]}],iconUrl:"https://raw.githubusercontent.com/TeamNewPipe/NewPipe/dev/fastlane/metadata/android/en-US/images/icon.png",screenshots:["https://raw.githubusercontent.com/TeamNewPipe/NewPipe/dev/fastlane/metadata/android/en-US/images/phoneScreenshots/00.png","https://raw.githubusercontent.com/TeamNewPipe/NewPipe/dev/fastlane/metadata/android/en-US/images/phoneScreenshots/01.png","https://raw.githubusercontent.com/TeamNewPipe/NewPipe/dev/fastlane/metadata/android/en-US/images/phoneScreenshots/02.png"],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"seal",name:"Seal",repo:"JunkFood02/Seal",packageId:"com.junkfood.seal",curated:!0,category:"media",status:"aktif",license:"GPL-3.0",apkSizeMb:28.6,apkDirect:!0,apkArchNote:"APK terpisah arm64-v8a (28.6 MB) & universal",fdroidUrl:"https://f-droid.org/packages/com.junkfood.seal/",izzyUrl:"https://apt.izzysoft.de/fdroid/index/apk/com.junkfood.seal",latestVersion:"v1.14.2",latestReleaseDate:"2026-11-18",lastCommitDate:"2026-12-04",stars:21900,recentMomentum:"+24% / 90h",activitySeries:[4,7,6,8,9,7,10,8,12,9,11,10],issueHealth:{open:145,closed90d:96,medianResponseDays:2},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Pengunduh video dan audio serbaguna berbasis yt-dlp dengan antarmuka Material You.",summary10s:{fungsi:"Mengunduh video, audio, subtitle, dan daftar putar dari ribuan situs menggunakan mesin yt-dlp.",cocokUntuk:"Pengguna yang sering menyimpan video edukasi, podcast, atau musik untuk diputar secara luring.",catatan:"Ukuran APK agak lebih besar karena menyertakan biner Python dan FFmpeg agar konversi audio berjalan langsung di perangkat."},features:["Menyematkan metadata sampul album dan tag ID3 otomatis pada audio.","Mendukung unduhan satu daftar putar penuh sekaligus dalam satu ketukan.","Pemilihan format dan resolusi fleksibel (MP4, WebM, MP3, FLAC, Opus).","Pembaruan mesin yt-dlp langsung dari menu pengaturan tanpa tunggu rilis APK."],alternatives:["Snaptube","VidMate","Y2Mate","4K Video Downloader"],keywords:["unduh media","download video","download lagu","konverter mp3","yt-dlp android","simpan video offline"],releases:[{version:"v1.14.2",date:"2026-11-18",sizeMb:28.6,notes:["Pembaruan bundel yt-dlp terbaru serta perbaikan unduhan subtitle SRT.","Penyesuaian izin penyimpanan scoped storage Android 15."]},{version:"v1.14.0",date:"2026-09-30",sizeMb:28.2,notes:["Halaman antrean unduhan baru dengan estimasi ukuran dan kecepatan.","Template penamaan berkas kustom untuk kreator dan arsiparis."]},{version:"v1.13.4",date:"2026-07-12",sizeMb:27.9,notes:["Perbaikan dukungan cookie impor dan tombol jeda unduhan massal."]}],iconUrl:"https://raw.githubusercontent.com/JunkFood02/Seal/main/fastlane/metadata/android/en-US/images/icon.png",screenshots:["https://raw.githubusercontent.com/JunkFood02/Seal/main/fastlane/metadata/android/en-US/images/phoneScreenshots/1.jpg","https://raw.githubusercontent.com/JunkFood02/Seal/main/fastlane/metadata/android/en-US/images/phoneScreenshots/2.jpg","https://raw.githubusercontent.com/JunkFood02/Seal/main/fastlane/metadata/android/en-US/images/phoneScreenshots/3.jpg"],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"obtainium",name:"Obtainium",repo:"ImranR98/Obtainium",packageId:"dev.imranr.obtainium",curated:!0,category:"utilitas",status:"aktif",license:"GPL-3.0",apkSizeMb:19.4,apkDirect:!0,apkArchNote:"APK arm64-v8a & x86_64 tersedia",fdroidUrl:null,izzyUrl:"https://apt.izzysoft.de/fdroid/index/apk/dev.imranr.obtainium",latestVersion:"v1.1.42",latestReleaseDate:"2026-12-03",lastCommitDate:"2026-12-07",stars:14800,recentMomentum:"+31% / 90h",activitySeries:[7,9,8,10,11,9,12,10,13,12,14,13],issueHealth:{open:78,closed90d:142,medianResponseDays:2},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Pelacak pembaruan dan pemasang APK langsung dari GitHub Releases, GitLab, dan F-Droid.",summary10s:{fungsi:"Memantau rilis terbaru aplikasi FOSS langsung dari repository sumbernya tanpa perantara toko aplikasi.",cocokUntuk:"Power user maupun pengguna harian yang ingin mendapat pembaruan aplikasi secepat developer merilisnya.",catatan:"Hampir semua entri di FOSS Tracker menyediakan tautan salin Obtainium agar Anda bisa memantau rilis secara otomatis."},features:["Mengunduh dan memperbarui APK langsung dari GitHub, GitLab, Codeberg, dan F-Droid.","Mendukung ekspor/impor daftar aplikasi dalam format JSON dan deep-link.","Pengecekan pembaruan latar belakang terjadwal dengan notifikasi ringan.","Verifikasi tanda tangan paket dan dukungan Shizuku untuk pasang senyap."],alternatives:["Google Play Store","Aurora Store","APKMirror Installer"],keywords:["update apk otomatis","pelacak rilis","toko aplikasi foss","github releases updater","app updater"],releases:[{version:"v1.1.42",date:"2026-12-03",sizeMb:19.4,notes:["Deteksi arsitektur APK lebih cerdas untuk rilis dengan banyak varian.","Perbaikan impor konfigurasi massal dari JSON."]},{version:"v1.1.40",date:"2026-11-05",sizeMb:19.2,notes:["Dukungan pelacakan rilis pratinjau (pre-release) per aplikasi.","Optimasi konsumsi baterai saat sinkronisasi latar belakang."]},{version:"v1.1.38",date:"2026-09-19",sizeMb:18.9,notes:["Penambahan filter kategori pada daftar aplikasi terpasang."]}],iconUrl:"https://raw.githubusercontent.com/ImranR98/Obtainium/main/assets/graphics/icon-512x512.png",screenshots:["https://raw.githubusercontent.com/ImranR98/Obtainium/main/assets/screenshots/1.apps.png","https://raw.githubusercontent.com/ImranR98/Obtainium/main/assets/screenshots/2.dark_theme.png","https://raw.githubusercontent.com/ImranR98/Obtainium/main/assets/screenshots/3.material_you.png"],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"localsend",name:"LocalSend",repo:"localsend/localsend",packageId:"org.localsend.localsend_app",curated:!0,category:"utilitas",status:"aktif",license:"MIT",apkSizeMb:21.8,apkDirect:!0,apkArchNote:"APK arm64-v8a & armeabi-v7a di GitHub Releases",fdroidUrl:"https://f-droid.org/packages/org.localsend.localsend_app/",izzyUrl:"https://apt.izzysoft.de/fdroid/index/apk/org.localsend.localsend_app",latestVersion:"v1.17.0",latestReleaseDate:"2026-11-24",lastCommitDate:"2026-12-06",stars:59200,recentMomentum:"+28% / 90h",activitySeries:[8,9,7,10,11,9,10,12,11,13,12,14],issueHealth:{open:164,closed90d:118,medianResponseDays:3},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Kirim berkas, foto, dan teks antar HP dan laptop lewat Wi-Fi lokal tanpa internet.",summary10s:{fungsi:"Berbagi file lintas perangkat (Android, Windows, macOS, Linux, iOS) melalui jaringan Wi-Fi yang sama.",cocokUntuk:"Siapa saja yang ingin memindahkan foto atau dokumen besar secepat AirDrop tanpa kabel dan tanpa kuota.",catatan:"Pastikan kedua perangkat terhubung ke Wi-Fi atau hotspot yang sama; mendukung HTTPS lokal untuk keamanan."},features:["Tanpa koneksi internet, tanpa akun, dan tanpa batas ukuran berkas.","Tersedia untuk Android, iPhone, Windows, macOS, dan Linux.","Mendukung pengiriman folder utuh, teks singkat, dan clipboard.","Mode terima cepat dan perlindungan PIN untuk perangkat di jaringan publik."],alternatives:["AirDrop","Nearby Share","Quick Share","SHAREit","Send Anywhere"],keywords:["kirim file wifi","transfer foto ke laptop","pengganti shareit","berbagi berkas offline","airdrop android"],releases:[{version:"v1.17.0",date:"2026-11-24",sizeMb:21.8,notes:["Kecepatan transfer berkas besar meningkat hingga 22% dengan buffering baru.","Mode riwayat transfer dan pratinjau gambar sebelum menerima."]},{version:"v1.16.1",date:"2026-09-10",sizeMb:21.3,notes:["Perbaikan penemuan perangkat di jaringan kampus dan router dual-band."]},{version:"v1.16.0",date:"2026-07-28",sizeMb:21.1,notes:["Penambahan fitur berbagi lewat tautan browser lokal tanpa instal aplikasi di penerima."]}],iconUrl:"https://raw.githubusercontent.com/localsend/localsend/main/fastlane/metadata/android/en-US/images/icon.png",screenshots:["https://raw.githubusercontent.com/localsend/localsend/main/fastlane/metadata/android/en-US/images/phoneScreenshots/1.jpg","https://raw.githubusercontent.com/localsend/localsend/main/fastlane/metadata/android/en-US/images/phoneScreenshots/2.jpg","https://raw.githubusercontent.com/localsend/localsend/main/fastlane/metadata/android/en-US/images/phoneScreenshots/3.jpg"],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"aegis-authenticator",name:"Aegis Authenticator",repo:"beemdevelopment/Aegis",packageId:"com.beemdevelopment.aegis",curated:!0,category:"privasi-keamanan",status:"aktif",license:"GPL-3.0",apkSizeMb:8.7,apkDirect:!0,apkArchNote:"APK Universal & Google-free build tersedia",fdroidUrl:"https://f-droid.org/packages/com.beemdevelopment.aegis/",izzyUrl:"https://apt.izzysoft.de/fdroid/index/apk/com.beemdevelopment.aegis",latestVersion:"v3.3.2",latestReleaseDate:"2026-11-12",lastCommitDate:"2026-12-02",stars:11200,recentMomentum:"+14% / 90h",activitySeries:[5,6,4,7,5,8,6,7,6,8,7,9],issueHealth:{open:54,closed90d:48,medianResponseDays:3},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Pengelola kode 2FA (TOTP/HOTP) terenkripsi dengan cadangan otomatis dan tanpa cloud paksa.",summary10s:{fungsi:"Menyimpan dan menghasilkan kode verifikasi dua langkah (2FA) secara aman dalam brankas terenkripsi AES-256.",cocokUntuk:"Pengguna yang ingin meninggalkan Google Authenticator/Authy agar bisa mencadangkan vault 2FA sendiri.",catatan:"Aktifkan pencadangan otomatis ke folder lokal atau Nextcloud agar kode tidak hilang saat ganti ponsel."},features:["Enkripsi vault lokal penuh dengan kata sandi dan kunci biometrik sidik jari.","Impor langsung dari Google Authenticator, Authy, 2FAS, andOTP, dan Bitwarden.","Pencadangan terenkripsi otomatis setiap ada perubahan entri.","Pengelompokan token berdasarkan kategori (Kerja, Keuangan, Sosial) dan ikon kustom."],alternatives:["Google Authenticator","Authy","Microsoft Authenticator"],keywords:["2fa","kode otp","autentikator aman","backup 2fa","keamanan akun","totp"],releases:[{version:"v3.3.2",date:"2026-11-12",sizeMb:8.7,notes:["Peningkatan kompatibilitas pemindaian QR kode migrasi Google Authenticator.","Perbaikan penguncian otomatis saat berpindah aplikasi."]},{version:"v3.3.0",date:"2026-08-19",sizeMb:8.5,notes:["Dukungan tampilan kompak dan pencarian token lebih cepat."]},{version:"v3.2.1",date:"2026-05-27",sizeMb:8.4,notes:["Pembaruan paket ikon merek bawaan dan perbaikan ekspor terenkripsi."]}],iconUrl:"https://raw.githubusercontent.com/beemdevelopment/Aegis/master/metadata/en-US/images/icon.png",screenshots:["https://raw.githubusercontent.com/beemdevelopment/Aegis/master/metadata/en-US/images/phoneScreenshots/screenshot1.png","https://raw.githubusercontent.com/beemdevelopment/Aegis/master/metadata/en-US/images/phoneScreenshots/screenshot2.png","https://raw.githubusercontent.com/beemdevelopment/Aegis/master/metadata/en-US/images/phoneScreenshots/screenshot3.png"],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"fossify-gallery",name:"Fossify Gallery",repo:"FossifyOrg/Gallery",packageId:"org.fossify.gallery",curated:!0,category:"media",status:"aktif",license:"GPL-3.0",apkSizeMb:7.4,apkDirect:!0,apkArchNote:"APK ringan bebas izin internet penuh",fdroidUrl:"https://f-droid.org/packages/org.fossify.gallery/",izzyUrl:"https://apt.izzysoft.de/fdroid/index/apk/org.fossify.gallery",latestVersion:"v1.9.1",latestReleaseDate:"2026-11-26",lastCommitDate:"2026-12-05",stars:3100,recentMomentum:"+22% / 90h",activitySeries:[6,5,7,8,6,9,8,10,9,11,10,12],issueHealth:{open:89,closed90d:72,medianResponseDays:4},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Galeri foto & video luring cepat, bebas iklan, dan tanpa pemindaian cloud.",summary10s:{fungsi:"Menampilkan, menyunting ringan, menyembunyikan folder, dan mengelola foto/video secara lokal.",cocokUntuk:"Pengguna yang lelah dengan notifikasi kuota penuh di Google Photos atau iklan di galeri bawaan HP.",catatan:"Penerus komunitas resmi dari Simple Gallery setelah aplikasi lama dibeli pihak komersial."},features:["Sepenuhnya luring: tidak ada sinkronisasi cloud tersembunyi atau analitik.","Editor foto bawaan untuk pangkas, putar, gambar coretan, dan ubah ukuran.","Kunci folder tersembunyi dengan PIN, pola, atau sidik jari.","Mendukung berbagai format termasuk RAW, SVG, WebP, dan GIF."],alternatives:["Google Photos","Samsung Gallery","QuickPic"],keywords:["galeri foto ringan","galeri tanpa iklan","sembunyikan foto","penampil gambar offline","simple gallery"],releases:[{version:"v1.9.1",date:"2026-11-26",sizeMb:7.4,notes:["Perbaikan pemuatan thumbnail folder dengan ribuan foto.","Dukungan pemutaran video HDR lebih halus."]},{version:"v1.9.0",date:"2026-10-08",sizeMb:7.2,notes:["Opsi menghapus data lokasi EXIF saat membagikan foto."]},{version:"v1.8.3",date:"2026-08-15",sizeMb:7.1,notes:["Perbaikan tempat sampah (recycle bin) pada kartu SD eksternal."]}],iconUrl:"https://raw.githubusercontent.com/FossifyOrg/Gallery/main/fastlane/metadata/android/en-US/images/icon.png",screenshots:["https://raw.githubusercontent.com/FossifyOrg/Gallery/main/fastlane/metadata/android/en-US/images/phoneScreenshots/1_en-US.png","https://raw.githubusercontent.com/FossifyOrg/Gallery/main/fastlane/metadata/android/en-US/images/phoneScreenshots/2_en-US.png","https://raw.githubusercontent.com/FossifyOrg/Gallery/main/fastlane/metadata/android/en-US/images/phoneScreenshots/3_en-US.png"],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"fossify-file-manager",name:"Fossify File Manager",repo:"FossifyOrg/File-Manager",packageId:"org.fossify.filemanager",curated:!0,category:"utilitas",status:"aktif",license:"GPL-3.0",apkSizeMb:5.8,apkDirect:!0,apkArchNote:"APK tunggal 5.8 MB",fdroidUrl:"https://f-droid.org/packages/org.fossify.filemanager/",izzyUrl:"https://apt.izzysoft.de/fdroid/index/apk/org.fossify.filemanager",latestVersion:"v1.7.0",latestReleaseDate:"2026-11-20",lastCommitDate:"2026-12-03",stars:1450,recentMomentum:"+16% / 90h",activitySeries:[4,5,6,5,7,6,8,7,8,9,8,10],issueHealth:{open:42,closed90d:39,medianResponseDays:4},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Pengelola berkas minimalis berukuran di bawah 6 MB dengan kompresi ZIP dan analisis penyimpanan.",summary10s:{fungsi:"Menjelajah folder penyimpanan internal/SD card, mengompresi arsip ZIP, dan menganalisis file besar.",cocokUntuk:"Pengguna ponsel RAM kecil atau siapa saja yang menginginkan file manager bersih tanpa bloatware.",catatan:"Sangat ringan (5.8 MB) dan tidak meminta izin internet sama sekali."},features:["Operasi lengkap: salin, pindah, ganti nama massal, dan kompres/ekstrak ZIP.","Analisis penggunaan ruang penyimpanan untuk menemukan folder pemakan memori.","Dukungan akses folder root (opsional) serta penanda folder favorit.","Tanpa iklan, tanpa rekomendasi pembersih RAM palsu."],alternatives:["Files by Google","ES File Explorer","Solid Explorer"],keywords:["file manager ringan","pengelola berkas","ekstrak zip","cek memori penuh","ram kecil"],releases:[{version:"v1.7.0",date:"2026-11-20",sizeMb:5.8,notes:["Penambahan tampilan detail hash SHA-256 berkas untuk verifikasi APK.","Peningkatan kecepatan pencarian file di direktori dalam."]},{version:"v1.6.2",date:"2026-09-12",sizeMb:5.7,notes:["Perbaikan pengurutan berdasarkan ukuran folder pada mode analisis."]},{version:"v1.6.0",date:"2026-07-04",sizeMb:5.6,notes:["Dukungan tema Material You dinamis mengikuti wallpaper sistem."]}],iconUrl:"https://raw.githubusercontent.com/FossifyOrg/File-Manager/main/fastlane/metadata/android/en-US/images/icon.png",screenshots:["https://raw.githubusercontent.com/FossifyOrg/File-Manager/main/fastlane/metadata/android/en-US/images/phoneScreenshots/1_en-US.png","https://raw.githubusercontent.com/FossifyOrg/File-Manager/main/fastlane/metadata/android/en-US/images/phoneScreenshots/2_en-US.png","https://raw.githubusercontent.com/FossifyOrg/File-Manager/main/fastlane/metadata/android/en-US/images/phoneScreenshots/3_en-US.png"],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"oss-document-scanner",name:"OSS Document Scanner",repo:"Akylas/OSS-DocumentScanner",packageId:"com.akylas.documentscanner",curated:!0,category:"produktivitas",status:"aktif",license:"MIT",apkSizeMb:26.4,apkDirect:!0,apkArchNote:"APK arm64-v8a & universal di GitHub Releases",fdroidUrl:null,izzyUrl:"https://apt.izzysoft.de/fdroid/index/apk/com.akylas.documentscanner",latestVersion:"v1.13.5",latestReleaseDate:"2026-11-30",lastCommitDate:"2026-12-06",stars:4200,recentMomentum:"+27% / 90h",activitySeries:[6,7,8,7,9,10,9,11,10,12,11,13],issueHealth:{open:63,closed90d:88,medianResponseDays:3},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!1},tagline:"Pemindai dokumen ke PDF, deteksi tepi otomatis, OCR teks, dan kompres PDF sepenuhnya luring.",summary10s:{fungsi:"Memindai KTP, kwitansi, dan dokumen kertas menjadi PDF rapi dengan kompresi ukuran file dan OCR offline.",cocokUntuk:"Mahasiswa, pekerja, dan pelamar kerja yang sering memindai berkas dan mengompres PDF tanpa unggah ke server.",catatan:"Semua pemrosesan OCR dan kompresi PDF berjalan di ponsel Anda—dokumen sensitif tidak pernah keluar perangkat."},features:["Deteksi tepi kertas otomatis dengan koreksi perspektif dan filter hitam-putih tajam.","Ekspor dan kompres PDF dengan kontrol kualitas gambar agar lolos batas unggah.","Pengenalan teks (OCR) luring dalam berbagai bahasa langsung di perangkat.","Bebas watermark dan bebas batas jumlah halaman harian."],alternatives:["CamScanner","Adobe Scan","Microsoft Lens","iLovePDF"],keywords:["kompres pdf","scan dokumen","pengganti camscanner","ubah foto ke pdf","ocr offline","gabung pdf"],releases:[{version:"v1.13.5",date:"2026-11-30",sizeMb:26.4,notes:["Preset baru kompresi PDF target di bawah 500 KB & 1 MB untuk unggah dokumen resmi.","Deteksi sudut kertas pada pencahayaan redup lebih akurat."]},{version:"v1.13.1",date:"2026-10-16",sizeMb:26.1,notes:["Opsi penomoran halaman dan pengurutan ulang lembar PDF lewat seret-lepas."]},{version:"v1.12.8",date:"2026-08-29",sizeMb:25.8,notes:["Peningkatan akurasi OCR Bahasa Indonesia dan Bahasa Inggris."]}],iconUrl:"https://raw.githubusercontent.com/ossappscollective/OSS-DocumentScanner/main/fastlane/metadata/com.akylas.documentscanner/android/en-US/images/icon.png",screenshots:["https://raw.githubusercontent.com/ossappscollective/OSS-DocumentScanner/main/fastlane/metadata/com.akylas.documentscanner/android/en-US/images/phoneScreenshots/1_en-US.jpg","https://raw.githubusercontent.com/ossappscollective/OSS-DocumentScanner/main/fastlane/metadata/com.akylas.documentscanner/android/en-US/images/phoneScreenshots/2_en-US.jpg","https://raw.githubusercontent.com/ossappscollective/OSS-DocumentScanner/main/fastlane/metadata/com.akylas.documentscanner/android/en-US/images/phoneScreenshots/3_en-US.jpg"],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"image-toolbox",name:"Image Toolbox",repo:"T8RIN/ImageToolbox",packageId:"ru.tech.imageresizershrinker",curated:!0,category:"produktivitas",status:"aktif",license:"Apache-2.0",apkSizeMb:34.2,apkDirect:!0,apkArchNote:"APK arm64-v8a & versi FOSS tanpa GMS tersedia",fdroidUrl:"https://f-droid.org/packages/ru.tech.imageresizerspz/",izzyUrl:"https://apt.izzysoft.de/fdroid/index/apk/ru.tech.imageresizerspz",latestVersion:"v3.2.0",latestReleaseDate:"2026-12-02",lastCommitDate:"2026-12-07",stars:8900,recentMomentum:"+34% / 90h",activitySeries:[9,10,8,11,12,10,13,12,14,13,15,14],issueHealth:{open:37,closed90d:134,medianResponseDays:1},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Alat lengkap ubah ukuran gambar, kompres foto massal, gabung gambar ke PDF, dan hapus EXIF.",summary10s:{fungsi:"Memperkecil ukuran gambar, mengonversi format (WebP/AVIF/JPG/PNG), dan menyusun gambar ke PDF secara luring.",cocokUntuk:"Pengguna yang sering mengecilkan ukuran foto atau menyusun lampiran PDF tanpa perlu situs web online.",catatan:"Pilih varian aset *-foss-release.apk di GitHub Releases bila menginginkan build tanpa modul ML Kit Google."},features:["Kompresi dan ubah ukuran puluhan gambar sekaligus dalam satu proses (batch).","Konversi gambar ke PDF serta kompresi hasil PDF secara lokal.","Hapus metadata EXIF lokasi dan kamera sebelum mengunggah foto ke internet.","Mendukung format modern AVIF, JXL, HEIC, SVG, dan WebP."],alternatives:["Smallpdf","TinyPNG","Photo Compress 2.0","PicsArt"],keywords:["kompres foto","kompres pdf","ubah ukuran gambar","hapus exif","konversi webp","gabung gambar ke pdf"],releases:[{version:"v3.2.0",date:"2026-12-02",sizeMb:34.2,notes:["Penambahan mode target ukuran KB untuk unggahan dokumen administrasi.","Peningkatan kecepatan pembuatan PDF dari 50+ gambar."]},{version:"v3.1.4",date:"2026-10-28",sizeMb:33.8,notes:["Penambahan alat blur area sensitif dan tanda tangan cepat pada dokumen gambar."]},{version:"v3.1.0",date:"2026-09-11",sizeMb:33.4,notes:["Antarmuka pemilihan alat lebih ringkas dengan pencarian fitur."]}],iconUrl:"https://raw.githubusercontent.com/T8RIN/ImageToolbox/master/fastlane/metadata/android/en-US/images/icon.png",screenshots:["https://raw.githubusercontent.com/T8RIN/ImageToolbox/master/fastlane/metadata/android/en-US/images/phoneScreenshots/01.png","https://raw.githubusercontent.com/T8RIN/ImageToolbox/master/fastlane/metadata/android/en-US/images/phoneScreenshots/02.png","https://raw.githubusercontent.com/T8RIN/ImageToolbox/master/fastlane/metadata/android/en-US/images/phoneScreenshots/03.png"],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"breezy-weather",name:"Breezy Weather",repo:"breezy-weather/breezy-weather",packageId:"org.breezyweather",curated:!0,category:"utilitas",status:"aktif",license:"GPL-3.0",apkSizeMb:14.2,apkDirect:!0,apkArchNote:"APK standar & F-Droid build resmi",fdroidUrl:"https://f-droid.org/packages/org.breezyweather/",izzyUrl:"https://apt.izzysoft.de/fdroid/index/apk/org.breezyweather",latestVersion:"v5.4.1",latestReleaseDate:"2026-11-22",lastCommitDate:"2026-12-05",stars:6800,recentMomentum:"+21% / 90h",activitySeries:[6,7,8,7,8,9,8,10,9,10,11,10],issueHealth:{open:108,closed90d:91,medianResponseDays:3},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Aplikasi prakiraan cuaca Material Design tanpa iklan dengan widget bersih dan indeks kualitas udara.",summary10s:{fungsi:"Menampilkan prakiraan cuaca per jam dan harian, indeks UV, curah hujan, serta kualitas udara dari sumber terbuka.",cocokUntuk:"Pengguna yang ingin mengganti aplikasi cuaca bawaan HP yang penuh iklan dan berita sensasional.",catatan:"Gunakan sumber data Open-Meteo (bawaan) yang tidak memerlukan kunci API atau pendaftaran."},features:["Sumber data fleksibel (Open-Meteo, Bright Sky, MET Norway) tanpa pelacakan.","Beragam widget layar beranda yang bersih dan hemat baterai.","Grafik curah hujan, indeks UV, kelembapan, dan kualitas udara (AQI).","Peringatan cuaca ekstrem dan jadwal ringkasan cuaca pagi hari."],alternatives:["AccuWeather","The Weather Channel","Weather & Radar"],keywords:["prakiraan cuaca","widget cuaca","kualitas udara","cuaca tanpa iklan","bmkg alternatif"],releases:[{version:"v5.4.1",date:"2026-11-22",sizeMb:14.2,notes:["Penyempurnaan grafik peluang hujan dan widget jam+cuaca 4x2."]},{version:"v5.4.0",date:"2026-10-03",sizeMb:14,notes:["Dukungan grafik arah angin dan visibilitas pada halaman rincian."]},{version:"v5.3.2",date:"2026-08-11",sizeMb:13.8,notes:["Perbaikan pembaruan lokasi GPS pasif yang lebih hemat daya."]}],iconUrl:"https://raw.githubusercontent.com/breezy-weather/breezy-weather/main/fastlane/metadata/android/en-US/images/icon.png",screenshots:["https://raw.githubusercontent.com/breezy-weather/breezy-weather/main/fastlane/metadata/android/en-US/images/phoneScreenshots/01-main-header-light.png","https://raw.githubusercontent.com/breezy-weather/breezy-weather/main/fastlane/metadata/android/en-US/images/phoneScreenshots/02-main-header-dark.png","https://raw.githubusercontent.com/breezy-weather/breezy-weather/main/fastlane/metadata/android/en-US/images/phoneScreenshots/03-main-blocks-1.png"],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"organic-maps",name:"Organic Maps",repo:"organicmaps/organicmaps",packageId:"app.organicmaps",curated:!0,category:"utilitas",status:"aktif",license:"Apache-2.0",apkSizeMb:68.5,apkDirect:!1,apkArchNote:"APK resmi didistribusikan melalui F-Droid & situs organicmaps.app (tidak di-attach langsung di GitHub Releases)",fdroidUrl:"https://f-droid.org/packages/app.organicmaps/",izzyUrl:null,latestVersion:"v2026.11.25",latestReleaseDate:"2026-11-25",lastCommitDate:"2026-12-07",stars:10900,recentMomentum:"+17% / 90h",activitySeries:[7,8,9,8,9,10,8,9,10,11,10,11],issueHealth:{open:490,closed90d:215,medianResponseDays:4},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Peta dan navigasi GPS luring berbasis OpenStreetMap tanpa iklan, tanpa akun, dan hemat baterai.",summary10s:{fungsi:"Navigasi belokan demi belokan (mobil, motor, sepeda, jalan kaki) dengan peta yang diunduh penuh ke ponsel.",cocokUntuk:"Pelancong, pendaki, dan pengguna harian yang ingin peta tanpa pelacakan lokasi terus-menerus.",catatan:"Rilis APK tidak diunggah di tab GitHub Releases—pasang melalui F-Droid agar tetap mendapat pembaruan otomatis."},features:["Peta 100% luring per provinsi/negara, tetap akurat saat tidak ada sinyal.","Pencarian tempat (POM bensin, ATM, masjid, rumah makan) tanpa kuota.","Garis kontur ketinggian dan jalur pendakian bawaan.","Nol telemetri dan konsumsi baterai jauh lebih rendah dibanding Google Maps."],alternatives:["Google Maps","Waze","Maps.me"],keywords:["peta offline","navigasi gps tanpa kuota","openstreetmaps","rute perjalanan","map bebas pelacakan"],releases:[{version:"v2026.11.25",date:"2026-11-25",sizeMb:68.5,notes:["Pembaruan data peta OpenStreetMap November serta rute sepeda lebih baik.","Peningkatan tampilan instruksi jalur persimpangan."]},{version:"v2026.10.20",date:"2026-10-20",sizeMb:67.9,notes:["Pencarian alamat luring lebih cepat untuk kota besar Asia Tenggara."]},{version:"v2026.09.15",date:"2026-09-15",sizeMb:67.4,notes:["Dukungan impor/ekspor penanda tempat format GPX."]}],iconUrl:"https://raw.githubusercontent.com/organicmaps/organicmaps/master/android/app/src/fdroid/play/listings/en-US/graphics/icon/1.png",screenshots:["https://raw.githubusercontent.com/organicmaps/organicmaps/master/android/app/src/fdroid/play/listings/en-US/graphics/phone-screenshots/1.jpg","https://raw.githubusercontent.com/organicmaps/organicmaps/master/android/app/src/fdroid/play/listings/en-US/graphics/phone-screenshots/2.jpg","https://raw.githubusercontent.com/organicmaps/organicmaps/master/android/app/src/fdroid/play/listings/en-US/graphics/phone-screenshots/3.jpg"],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"antennapod",name:"AntennaPod",repo:"AntennaPod/AntennaPod",packageId:"de.danoeh.antennapod",curated:!0,category:"media",status:"aktif",license:"MIT",apkSizeMb:12.1,apkDirect:!0,apkArchNote:"APK universal tersedia di GitHub Releases & F-Droid",fdroidUrl:"https://f-droid.org/packages/de.danoeh.antennapod/",izzyUrl:null,latestVersion:"v3.6.1",latestReleaseDate:"2026-11-15",lastCommitDate:"2026-12-04",stars:6900,recentMomentum:"+15% / 90h",activitySeries:[5,6,7,6,8,7,7,8,9,8,9,10],issueHealth:{open:280,closed90d:105,medianResponseDays:3},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Pemutar dan pengelola podcast open-source matang dengan unduhan otomatis dan antrean pintar.",summary10s:{fungsi:"Mencari, berlangganan, dan mendengarkan jutaan podcast lewat RSS publik tanpa akun atau iklan sisipan aplikasi.",cocokUntuk:"Pendengar podcast rutin yang ingin kontrol penuh atas antrean unduhan dan kecepatan putar.",catatan:"Mendukung ekspor/impor OPML sehingga daftar podcast mudah dipindahkan ke perangkat lain."},features:["Pencarian direktori podcast global (Podcast Index & iTunes API) serta RSS privat.","Unduh episode baru otomatis saat terhubung Wi-Fi dan hapus setelah selesai didengar.","Pengaturan kecepatan putar variabel, penguat suara, dan lewati bagian hening.","Dukungan bab (chapters), timer tidur, dan Android Auto."],alternatives:["Spotify Podcasts","Pocket Casts","Apple Podcasts","Google Podcasts"],keywords:["pemutar podcast","rss audio","dengar podcast offline","antrean audio"],releases:[{version:"v3.6.1",date:"2026-11-15",sizeMb:12.1,notes:["Perbaikan sinkronisasi OPML dan kestabilan pemutaran via Bluetooth."]},{version:"v3.6.0",date:"2026-09-25",sizeMb:11.9,notes:["Tampilan statistik mendengarkan lokal dan penyempurnaan layar utama."]},{version:"v3.5.0",date:"2026-07-10",sizeMb:11.7,notes:["Pembaruan dukungan transkrip episode podcast."]}],iconUrl:"https://raw.githubusercontent.com/AntennaPod/StoreMetadata/main/listings/en-US/graphics/icon/icon.png",screenshots:["https://raw.githubusercontent.com/AntennaPod/StoreMetadata/main/listings/en-US/graphics/phone-screenshots/00.png","https://raw.githubusercontent.com/AntennaPod/StoreMetadata/main/listings/en-US/graphics/phone-screenshots/01.png","https://raw.githubusercontent.com/AntennaPod/StoreMetadata/main/listings/en-US/graphics/phone-screenshots/02.png"],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"auxio",name:"Auxio",repo:"OxygenCobalt/Auxio",packageId:"org.oxycblt.auxio",curated:!0,category:"media",status:"aktif",license:"GPL-3.0",apkSizeMb:7.9,apkDirect:!0,apkArchNote:"APK tunggal 7.9 MB",fdroidUrl:"https://f-droid.org/packages/org.oxycblt.auxio/",izzyUrl:"https://apt.izzysoft.de/fdroid/index/apk/org.oxycblt.auxio",latestVersion:"v3.6.2",latestReleaseDate:"2026-11-09",lastCommitDate:"2026-11-29",stars:3400,recentMomentum:"+12% / 90h",activitySeries:[4,5,4,6,5,7,6,5,7,6,8,7],issueHealth:{open:41,closed90d:34,medianResponseDays:4},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Pemutar musik lokal Material 3 cepat dengan dukungan tag FLAC/Opus presisi tanpa bloat.",summary10s:{fungsi:"Memutar koleksi MP3, FLAC, M4A, dan Opus yang tersimpan di perangkat dengan antarmuka modern yang ringan.",cocokUntuk:"Pengguna yang menyimpan lagu luring di HP dan menginginkan pemutar musik cepat tanpa fitur streaming atau iklan.",catatan:"Hanya untuk berkas musik lokal—tidak mendukung streaming daring; mendukung ReplayGain dan multi-artis."},features:["Indeksasi perpustakaan musik cepat dengan pemisahan tag multi-artis dan multi-genre.","Dukungan ReplayGain, lirik tersemat/LRC, dan sampul album resolusi penuh.","Antarmuka Material You bersih dengan jeda/lanjut saat mencabut headset.","Ukuran aplikasi di bawah 8 MB dan konsumsi baterai sangat minimal."],alternatives:["Poweramp","Musicolet","Samsung Music","BlackPlayer"],keywords:["pemutar musik offline","mp3 player ringan","flac player","musik lokal tanpa iklan"],releases:[{version:"v3.6.2",date:"2026-11-09",sizeMb:7.9,notes:["Perbaikan pengurutan album berdasarkan tahun rilis dan dukungan lirik LRC sinkron."]},{version:"v3.6.0",date:"2026-09-02",sizeMb:7.8,notes:["Penambahan tampilan folder fisik dan penyempurnaan antrean putar."]},{version:"v3.5.3",date:"2026-06-18",sizeMb:7.6,notes:["Optimasi pemindaian MediaStore pada Android 14–16."]}],iconUrl:"https://raw.githubusercontent.com/OxygenCobalt/Auxio/dev/fastlane/metadata/android/en-US/images/icon.png",screenshots:["https://raw.githubusercontent.com/OxygenCobalt/Auxio/dev/fastlane/metadata/android/en-US/images/phoneScreenshots/shot0.png","https://raw.githubusercontent.com/OxygenCobalt/Auxio/dev/fastlane/metadata/android/en-US/images/phoneScreenshots/shot1.png","https://raw.githubusercontent.com/OxygenCobalt/Auxio/dev/fastlane/metadata/android/en-US/images/phoneScreenshots/shot2.png"],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"cromite",name:"Cromite",repo:"uazo/cromite",packageId:"org.cromite.cromite",curated:!0,category:"privasi-keamanan",status:"aktif",license:"GPL-3.0",apkSizeMb:112,apkDirect:!0,apkArchNote:"Pilih arm64_ChromePublic.apk untuk ponsel modern",fdroidUrl:null,izzyUrl:null,latestVersion:"v131.0.6778.104",latestReleaseDate:"2026-12-01",lastCommitDate:"2026-12-07",stars:4600,recentMomentum:"+26% / 90h",activitySeries:[8,9,10,9,11,10,11,12,11,12,13,13],issueHealth:{open:132,closed90d:168,medianResponseDays:2},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Peramban berbasis Chromium dengan pemblokir iklan bawaan dan perlindungan sidik jari, penerus aktif Bromite.",summary10s:{fungsi:"Menjelajah web dengan kecepatan Chromium namun bebas telemetri Google dan dilengkapi adblock bawaan.",cocokUntuk:"Pengguna Chrome atau mantan pengguna Bromite yang menginginkan browser privat dengan patch keamanan rutin.",catatan:"Menggantikan proyek Bromite yang sudah berhenti; tersedia juga repo F-Droid kustom resmi dari pengembang."},features:["Pemblokir iklan dan pelacak (AdBlock Plus engine) aktif sejak pemasangan.","Mitigasi pelacakan sidik jari perangkat (canvas, WebGL, user-agent).","Dukungan skrip pengguna (userscripts) tanpa perlu peramban berat.","Mengikuti rilis keamanan Chromium terbaru dalam hitungan hari."],alternatives:["Google Chrome","Bromite","Brave Browser","Samsung Internet"],keywords:["browser bebas iklan","peramban aman","pengganti chrome","pengganti bromite","adblock browser"],releases:[{version:"v131.0.6778.104",date:"2026-12-01",sizeMb:112,notes:["Rebase ke Chromium 131 dengan tambalan keamanan web terbaru.","Pembaruan filter pemblokir iklan dan opsi tab grup lebih rapi."]},{version:"v130.0.6723.86",date:"2026-10-29",sizeMb:110.4,notes:["Perbaikan dukungan ekspor bookmark dan pengelola unduhan internal."]},{version:"v129.0.6668.70",date:"2026-09-24",sizeMb:109.8,notes:["Peningkatan isolasi cookie antar situs."]}],iconUrl:null,screenshots:[],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"rethinkdns",name:"RethinkDNS",repo:"celzero/rethink-app",packageId:"com.celzero.bravedns",curated:!0,category:"privasi-keamanan",status:"aktif",license:"Apache-2.0",apkSizeMb:16.5,apkDirect:!0,apkArchNote:"APK universal & F-Droid build tersedia",fdroidUrl:"https://f-droid.org/packages/com.celzero.bravedns/",izzyUrl:"https://apt.izzysoft.de/fdroid/index/apk/com.celzero.bravedns",latestVersion:"v0.5.5u",latestReleaseDate:"2026-11-17",lastCommitDate:"2026-12-05",stars:4100,recentMomentum:"+23% / 90h",activitySeries:[7,6,8,9,8,10,9,11,10,12,11,12],issueHealth:{open:118,closed90d:124,medianResponseDays:2},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Firewall tanpa root, pemblokir pelacak berbasis DNS-over-HTTPS, dan pemantau koneksi per aplikasi.",summary10s:{fungsi:"Memblokir iklan, domain pelacak, serta membatasi akses internet per aplikasi lewat VPN lokal tanpa akses root.",cocokUntuk:"Pengguna yang ingin tahu aplikasi mana saja yang diam-diam mengirim data latar belakang.",catatan:"Menggunakan slot VPN lokal Android (tidak bisa dipakai bersamaan dengan aplikasi VPN lain kecuali mode WireGuard internal)."},features:["Firewall per aplikasi: blokir Wi-Fi, data seluler, atau koneksi latar belakang.","DNS-over-HTTPS (DoH) dan DNSCrypt dengan daftar blokir yang bisa dikustomisasi.","Log koneksi real-time untuk mengaudit domain yang dihubungi tiap aplikasi.","Dukungan terowongan WireGuard terintegrasi bersama firewall."],alternatives:["AdGuard","Blokada","NextDNS App","GlassWire"],keywords:["blokir iklan sistem","firewall tanpa root","dns privat","pantau koneksi aplikasi","anti pelacak"],releases:[{version:"v0.5.5u",date:"2026-11-17",sizeMb:16.5,notes:["Peningkatan stabilitas mode WireGuard + DNS filter dan penghematan baterai."]},{version:"v0.5.5t",date:"2026-09-28",sizeMb:16.2,notes:["Filter log koneksi berdasarkan negara tujuan dan ukuran data."]},{version:"v0.5.5s",date:"2026-08-03",sizeMb:16,notes:["Pembaruan daftar blokir bawaan dan antarmuka aturan per aplikasi."]}],iconUrl:"https://raw.githubusercontent.com/celzero/rethink-app/main/fastlane/metadata/android/en-US/images/icon.png",screenshots:["https://raw.githubusercontent.com/celzero/rethink-app/main/fastlane/metadata/android/en-US/phoneScreenshots/1.png","https://raw.githubusercontent.com/celzero/rethink-app/main/fastlane/metadata/android/en-US/phoneScreenshots/2.png","https://raw.githubusercontent.com/celzero/rethink-app/main/fastlane/metadata/android/en-US/phoneScreenshots/3.png"],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"syncthing-fork",name:"Syncthing-Fork",repo:"Catfriend1/syncthing-android",packageId:"com.github.catfriend1.syncthingfork",curated:!0,category:"produktivitas",status:"aktif",license:"MPL-2.0",apkSizeMb:29.4,apkDirect:!0,apkArchNote:"APK arm64-v8a & universal di GitHub Releases",fdroidUrl:"https://f-droid.org/packages/com.github.catfriend1.syncthingandroid/",izzyUrl:"https://apt.izzysoft.de/fdroid/index/apk/com.github.catfriend1.syncthingandroid",latestVersion:"v1.28.1.3",latestReleaseDate:"2026-11-28",lastCommitDate:"2026-12-06",stars:3900,recentMomentum:"+29% / 90h",activitySeries:[6,7,8,9,8,10,11,10,12,11,13,13],issueHealth:{open:28,closed90d:64,medianResponseDays:2},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Sinkronisasi folder peer-to-peer otomatis antar HP, PC, dan NAS tanpa server pihak ketiga.",summary10s:{fungsi:"Menjaga folder foto, catatan, atau dokumen tetap sinkron otomatis antara ponsel dan komputer milik Anda sendiri.",cocokUntuk:"Pengguna yang ingin cadangan folder otomatis seperti Google Drive/OneDrive tanpa menyewa cloud.",catatan:"Merupakan penerus aktif yang direkomendasikan setelah aplikasi Syncthing-Android resmi dihentikan pengembangannya."},features:["Sinkronisasi terenkripsi langsung antar perangkat tanpa menyimpan file di server luar.","Kondisi hemat baterai: sinkronisasi hanya saat terhubung Wi-Fi atau sedang diisi daya.","Mendukung sinkronisasi satu arah (kirim saja / cadangan kamera) maupun dua arah.","Kompatibel penuh dengan Syncthing di Windows, Linux, dan macOS."],alternatives:["Google Drive","Dropbox","OneDrive","Resilio Sync"],keywords:["sinkronisasi file","backup foto otomatis","cloud pribadi","pengganti syncthing resmi","p2p sync"],releases:[{version:"v1.28.1.3",date:"2026-11-28",sizeMb:29.4,notes:["Pembaruan inti Syncthing v1.28.1 dengan peningkatan penghematan daya Doze Android 15."]},{version:"v1.28.0.2",date:"2026-10-12",sizeMb:29.1,notes:["Opsi jadwal sinkronisasi per folder dan penjadwalan malam hari."]},{version:"v1.27.12.1",date:"2026-08-21",sizeMb:28.8,notes:["Perbaikan izin akses semua file pada kartu SD."]}],iconUrl:"https://raw.githubusercontent.com/researchxxl/syncthing-android/main/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png",screenshots:["https://raw.githubusercontent.com/researchxxl/syncthing-android/main/app/src/main/play/listings/en-US/graphics/phone-screenshots/1.png","https://raw.githubusercontent.com/researchxxl/syncthing-android/main/app/src/main/play/listings/en-US/graphics/phone-screenshots/2.png","https://raw.githubusercontent.com/researchxxl/syncthing-android/main/app/src/main/play/listings/en-US/graphics/phone-screenshots/3.png"],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"thunderbird-android",name:"Thunderbird for Android",repo:"thunderbird/thunderbird-android",packageId:"net.thunderbird.android",curated:!0,category:"produktivitas",status:"aktif",license:"Apache-2.0",apkSizeMb:18.9,apkDirect:!0,apkArchNote:"APK resmi tersedia di GitHub Releases & F-Droid",fdroidUrl:"https://f-droid.org/packages/net.thunderbird.android/",izzyUrl:null,latestVersion:"v8.2",latestReleaseDate:"2026-11-21",lastCommitDate:"2026-12-06",stars:11800,recentMomentum:"+20% / 90h",activitySeries:[7,8,8,9,10,9,10,11,11,12,11,12],issueHealth:{open:540,closed90d:192,medianResponseDays:3},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Klien email multi-akun open-source resmi dari Mozilla/Thunderbird dengan dukungan PGP.",summary10s:{fungsi:"Mengelola banyak akun email (IMAP, POP3, Gmail, Outlook, domain kantor) dalam satu kotak masuk bersih.",cocokUntuk:"Pengguna yang ingin mengganti aplikasi Gmail/Outlook dengan klien email bebas pelacak piksel dan mendukung PGP.",catatan:"Berevolusi dari K-9 Mail dengan antarmuka lebih modern serta impor pengaturan mudah dari Thunderbird desktop via QR."},features:["Kotak masuk terpadu untuk banyak akun email sekaligus tanpa batas.","Impor konfigurasi akun cepat dari Thunderbird desktop melalui kode QR.","Dukungan enkripsi email OpenPGP bersama aplikasi OpenKeychain.","Pemblokiran gambar pelacak jarak jauh dan pengurutan folder yang fleksibel."],alternatives:["Gmail","Microsoft Outlook","Spark Mail","BlueMail"],keywords:["aplikasi email","klien imap","email tanpa pelacakan","k9 mail","openpgp"],releases:[{version:"v8.2",date:"2026-11-21",sizeMb:18.9,notes:["Peningkatan sinkronisasi folder IMAP Push dan penyempurnaan tema gelap pesan."]},{version:"v8.1",date:"2026-10-05",sizeMb:18.6,notes:["Pengaturan notifikasi per folder dan perbaikan pencarian subjek email."]},{version:"v8.0",date:"2026-08-14",sizeMb:18.4,notes:["Antarmuka navigasi akun baru serta impor QR kode dari Thunderbird desktop."]}],iconUrl:"https://raw.githubusercontent.com/thunderbird/thunderbird-android/main/app-metadata/net.thunderbird.android/en-US/images/icon.png",screenshots:["https://raw.githubusercontent.com/thunderbird/thunderbird-android/main/app-metadata/net.thunderbird.android/en-US/images/phoneScreenshots/1.png","https://raw.githubusercontent.com/thunderbird/thunderbird-android/main/app-metadata/net.thunderbird.android/en-US/images/phoneScreenshots/2.png","https://raw.githubusercontent.com/thunderbird/thunderbird-android/main/app-metadata/net.thunderbird.android/en-US/images/phoneScreenshots/3.png"],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"markor",name:"Markor",repo:"gsantner/markor",packageId:"net.gsantner.markor",curated:!0,category:"pendidikan-catatan",status:"aktif",license:"Apache-2.0",apkSizeMb:6.4,apkDirect:!0,apkArchNote:"APK universal sangat ringan (6.4 MB)",fdroidUrl:"https://f-droid.org/packages/net.gsantner.markor/",izzyUrl:"https://apt.izzysoft.de/fdroid/index/apk/net.gsantner.markor",latestVersion:"v2.13.4",latestReleaseDate:"2026-11-08",lastCommitDate:"2026-11-29",stars:4300,recentMomentum:"+11% / 90h",activitySeries:[4,5,5,6,5,6,7,6,7,6,8,7],issueHealth:{open:95,closed90d:42,medianResponseDays:5},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Aplikasi catatan luring berbasis teks polos & Markdown yang menyimpan file langsung di folder lokal.",summary10s:{fungsi:"Menulis catatan, daftar tugas todo.txt, dan jurnal dalam berkas Markdown (.md) biasa tanpa database terkunci.",cocokUntuk:"Pengguna yang ingin catatan tetap bisa dibuka selamanya di aplikasi apa pun dan mudah disinkronkan lewat Syncthing.",catatan:"Tidak mengunci catatan Anda dalam format proprietary; kompatibel dengan brankas Obsidian atau folder Git."},features:["Menyimpan langsung sebagai berkas `.md` atau `.txt` biasa di penyimpanan lokal.","Mendukung format catatan cepat QuickNote, daftar tugas `todo.txt`, dan ZimWiki.","Ekspor catatan ke PDF atau HTML secara luring dalam satu ketukan.","Sangat ringan (6.4 MB), bekerja mulus di ponsel spesifikasi rendah."],alternatives:["Google Keep","Evernote","Apple Notes","Notion"],keywords:["catatan offline","markdown editor","aplikasi catatan ringan","daftar tugas","note tanpa akun"],releases:[{version:"v2.13.4",date:"2026-11-08",sizeMb:6.4,notes:["Perbaikan pratinjau tabel Markdown dan tombol sisip tanggal cepat."]},{version:"v2.13.0",date:"2026-08-30",sizeMb:6.3,notes:["Penambahan pencarian teks di dalam seluruh folder catatan."]},{version:"v2.12.5",date:"2026-06-14",sizeMb:6.2,notes:["Peningkatan performa membuka dokumen teks sangat panjang."]}],iconUrl:"https://raw.githubusercontent.com/gsantner/markor/master/app/src/main/ic_launcher-web.png",screenshots:["https://raw.githubusercontent.com/gsantner/markor/master/metadata/en-US/phoneScreenshots/01.jpg","https://raw.githubusercontent.com/gsantner/markor/master/metadata/en-US/phoneScreenshots/02.jpg","https://raw.githubusercontent.com/gsantner/markor/master/metadata/en-US/phoneScreenshots/03.jpg"],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"saber",name:"Saber",repo:"saber-notes/saber",packageId:"com.adilhanney.saber",curated:!0,category:"pendidikan-catatan",status:"aktif",license:"GPL-3.0",apkSizeMb:32.1,apkDirect:!0,apkArchNote:"APK arm64-v8a tersedia di GitHub Releases & F-Droid",fdroidUrl:"https://f-droid.org/packages/com.adilhanney.saber/",izzyUrl:"https://apt.izzysoft.de/fdroid/index/apk/com.adilhanney.saber",latestVersion:"v0.25.2",latestReleaseDate:"2026-11-27",lastCommitDate:"2026-12-06",stars:4800,recentMomentum:"+18% / 90h",activitySeries:[6,7,6,8,7,9,8,9,10,9,11,10],issueHealth:{open:124,closed90d:76,medianResponseDays:3},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Buku catatan tulisan tangan stylus & anotasi PDF lintas platform dengan enkripsi sinkronisasi.",summary10s:{fungsi:"Mencatat dengan pena/stylus, menggambar sketsa kuliah, dan memberi coretan anotasi langsung pada file PDF.",cocokUntuk:"Pelajar, mahasiswa, dan pengguna tablet Android yang mencari alternatif GoodNotes/Notability open-source.",catatan:"Bekerja 100% luring secara lokal, dan tersedia opsi sinkronisasi terenkripsi end-to-end jika dibutuhkan."},features:["Latensi tulisan stylus rendah dengan fitur perapian bentuk dan penggaris.","Impor file PDF materi kuliah untuk dicoret-coret lalu ekspor kembali ke PDF.","Mode gelap pintar yang membalikkan warna tinta agar nyaman dibaca malam hari.","Sinkronisasi Nextcloud/Saber server terenkripsi secara opsional."],alternatives:["GoodNotes","Samsung Notes","Notability","OneNote"],keywords:["catatan offline","catatan stylus","anotasi pdf","catatan kuliah tablet","coret pdf"],releases:[{version:"v0.25.2",date:"2026-11-27",sizeMb:32.1,notes:["Peningkatan responsivitas pena S-Pen dan ekspor halaman PDF resolusi vektor."]},{version:"v0.25.0",date:"2026-10-09",sizeMb:31.8,notes:["Penambahan stabilo teks rapi dan folder bertingkat."]},{version:"v0.24.4",date:"2026-08-18",sizeMb:31.2,notes:["Optimasi memori saat membuka dokumen PDF di atas 100 halaman."]}],iconUrl:"https://raw.githubusercontent.com/saber-notes/saber/main/assets/icon/icon.png",screenshots:["https://raw.githubusercontent.com/saber-notes/saber/main/metadata/en-US/images/phoneScreenshots/1_home.png","https://raw.githubusercontent.com/saber-notes/saber/main/metadata/en-US/images/phoneScreenshots/2_editor.png","https://raw.githubusercontent.com/saber-notes/saber/main/metadata/en-US/images/phoneScreenshots/4_settings.png"],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"ankidroid",name:"AnkiDroid",repo:"ankidroid/Anki-Android",packageId:"com.ichi2.anki",curated:!0,category:"pendidikan-catatan",status:"aktif",license:"GPL-3.0",apkSizeMb:24.5,apkDirect:!0,apkArchNote:"APK arm64-v8a & universal di GitHub Releases",fdroidUrl:"https://f-droid.org/packages/com.ichi2.anki/",izzyUrl:null,latestVersion:"v2.20.1",latestReleaseDate:"2026-11-19",lastCommitDate:"2026-12-07",stars:9200,recentMomentum:"+16% / 90h",activitySeries:[7,8,8,9,8,10,9,10,11,10,11,12],issueHealth:{open:420,closed90d:240,medianResponseDays:2},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Kartu hafalan (flashcards) pengulangan berjarak (spaced repetition) untuk belajar bahasa dan kedokteran.",summary10s:{fungsi:"Membantu mengingat kosakata, rumus, atau materi ujian jangka panjang dengan algoritma FSRS/spaced repetition.",cocokUntuk:"Pelajar bahasa asing, mahasiswa kedokteran/hukum, dan peserta ujian sertifikasi.",catatan:"Semua dek belajar bisa dipakai luring sepenuhnya tanpa wajib membuat akun AnkiWeb."},features:["Algoritma FSRS modern untuk jadwal ulang hafalan yang lebih efisien.","Mendukung kartu berisi gambar, rekaman suara pelafalan, dan rumus LaTeX.","Belajar luring penuh dengan statistik progres harian di perangkat.","Kompatibel dengan ribuan dek komunitas dan Anki desktop."],alternatives:["Quizlet","Duolingo Flashcards","Brainscape"],keywords:["kartu hafalan","belajar bahasa","flashcards offline","spaced repetition","aplikasi belajar"],releases:[{version:"v2.20.1",date:"2026-11-19",sizeMb:24.5,notes:["Penyempurnaan penjadwal FSRS v5 dan pemutaran audio kartu lebih cepat."]},{version:"v2.19.3",date:"2026-09-20",sizeMb:24.1,notes:["Editor kartu baru dengan dukungan penutupan gambar (image occlusion) bawaan."]},{version:"v2.19.0",date:"2026-07-15",sizeMb:23.8,notes:["Mode belajar bebas gangguan dan penyesuaian gestur usap."]}],iconUrl:"https://raw.githubusercontent.com/ankidroid/Anki-Android/main/fastlane/metadata/android/en-US/images/icon.png",screenshots:["https://raw.githubusercontent.com/ankidroid/Anki-Android/main/fastlane/metadata/android/en-US/images/phoneScreenshots/1.png","https://raw.githubusercontent.com/ankidroid/Anki-Android/main/fastlane/metadata/android/en-US/images/phoneScreenshots/2.png","https://raw.githubusercontent.com/ankidroid/Anki-Android/main/fastlane/metadata/android/en-US/images/phoneScreenshots/3.png"],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"heliboard",name:"HeliBoard",repo:"Helium314/HeliBoard",packageId:"helium314.keyboard",curated:!0,category:"kustomisasi",status:"aktif",license:"GPL-3.0",apkSizeMb:12.8,apkDirect:!0,apkArchNote:"APK universal tanpa izin jaringan internet",fdroidUrl:"https://f-droid.org/packages/org.dslul.openboard.inputmethod.latin/",izzyUrl:"https://apt.izzysoft.de/fdroid/index/apk/helium314.keyboard",latestVersion:"v2.4",latestReleaseDate:"2026-11-23",lastCommitDate:"2026-12-06",stars:2800,recentMomentum:"+30% / 90h",activitySeries:[6,7,8,9,8,10,10,11,12,11,13,13],issueHealth:{open:67,closed90d:98,medianResponseDays:2},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Papan ketik 100% luring tanpa izin internet, kaya kustomisasi tata letak dan papan klip, penerus OpenBoard.",summary10s:{fungsi:"Menggantikan keyboard bawaan agar ketikan, kata sandi, dan clipboard tidak pernah dikirim ke server cloud.",cocokUntuk:"Pengguna yang menjaga privasi pengetikan serta mantan pengguna OpenBoard yang membutuhkan fitur modern.",catatan:"Aplikasi ini tidak memiliki izin akses internet sama sekali di manifest Android. Untuk swipe typing, pengguna dapat memuat pustaka opsional."},features:["Nol izin jaringan (android.permission.INTERNET tidak ada di aplikasi).","Baris angka opsional, riwayat clipboard tersemat, dan tema warna fleksibel.","Mendukung kamus Bahasa Indonesia luring dan tata letak kustom.","Mode satu tangan dan kursor geser lewat tombol spasi."],alternatives:["Gboard","Microsoft SwiftKey","OpenBoard","Grammarly Keyboard"],keywords:["keyboard privat","papan ketik tanpa internet","pengganti gboard","pengganti openboard","keyboard ringan"],releases:[{version:"v2.4",date:"2026-11-23",sizeMb:12.8,notes:["Kustomisasi tata letak tombol simbol kustom dan peningkatan riwayat clipboard."]},{version:"v2.3",date:"2026-09-18",sizeMb:12.5,notes:["Dukungan tema Material You dinamis serta baris alat cepat yang bisa disusun ulang."]},{version:"v2.2",date:"2026-07-22",sizeMb:12.2,notes:["Perbaikan autocorrect multi-bahasa secara simultan."]}],iconUrl:"https://raw.githubusercontent.com/HeliBorg/HeliBoard/main/fastlane/metadata/android/en-US/images/icon.png",screenshots:["https://raw.githubusercontent.com/HeliBorg/HeliBoard/main/fastlane/metadata/android/en-US/images/phoneScreenshots/1.png","https://raw.githubusercontent.com/HeliBorg/HeliBoard/main/fastlane/metadata/android/en-US/images/phoneScreenshots/10.png","https://raw.githubusercontent.com/HeliBorg/HeliBoard/main/fastlane/metadata/android/en-US/images/phoneScreenshots/11.png"],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"kvaesitso",name:"Kvaesitso",repo:"MM2-0/Kvaesitso",packageId:"de.mm20.launcher2.release",curated:!0,category:"kustomisasi",status:"aktif",license:"GPL-3.0",apkSizeMb:15.6,apkDirect:!0,apkArchNote:"APK rilis langsung & repo F-Droid resmi pengembang",fdroidUrl:null,izzyUrl:"https://apt.izzysoft.de/fdroid/index/apk/de.mm20.launcher2.release",latestVersion:"v1.34.2",latestReleaseDate:"2026-11-16",lastCommitDate:"2026-12-03",stars:3700,recentMomentum:"+19% / 90h",activitySeries:[5,7,6,8,7,9,8,10,9,10,11,10],issueHealth:{open:142,closed90d:89,medianResponseDays:3},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Peluncur layar beranda (launcher) berbasis pencarian cepat untuk aplikasi, kontak, berkas, dan kalkulator.",summary10s:{fungsi:"Menjadikan layar beranda Android bersih dengan bilah pencarian terpadu untuk membuka aplikasi, kontak, file, dan konversi satuan.",cocokUntuk:"Pengguna yang menyukai navigasi cepat berbasis ketik dibanding mencari ikon di banyak halaman.",catatan:"Semua widget dan tag aplikasi dapat disusun dalam satu guliran vertikal yang sangat responsif."},features:["Pencarian universal cepat: aplikasi, kontak, acara kalender, berkas, hingga hitungan matematika.","Pengelompokan aplikasi otomatis dengan tag kustom.","Mendukung paket ikon kustom dan widget Material You.","Tanpa iklan, tanpa umpan berita mengganggu di layar paling kiri."],alternatives:["Nova Launcher","Niagara Launcher","Smart Launcher","Pixel Launcher"],keywords:["launcher ringan","layar beranda bersih","pencarian cepat android","kustomisasi homescreen"],releases:[{version:"v1.34.2",date:"2026-11-16",sizeMb:15.6,notes:["Penyempurnaan pencarian tag aplikasi dan dukungan ikon bertema Android 16."]},{version:"v1.34.0",date:"2026-09-29",sizeMb:15.3,notes:["Widget musik bawaan diperbarui dengan dukungan warna sampul album."]},{version:"v1.33.1",date:"2026-08-08",sizeMb:15,notes:["Perbaikan performa animasi laci aplikasi di layar 120Hz."]}],iconUrl:"https://raw.githubusercontent.com/MM2-0/Kvaesitso/main/fastlane/metadata/android/en-US/images/icon.png",screenshots:["https://raw.githubusercontent.com/MM2-0/Kvaesitso/main/fastlane/metadata/android/en-US/images/phoneScreenshots/screenshot01.jpg","https://raw.githubusercontent.com/MM2-0/Kvaesitso/main/fastlane/metadata/android/en-US/images/phoneScreenshots/screenshot02.jpg","https://raw.githubusercontent.com/MM2-0/Kvaesitso/main/fastlane/metadata/android/en-US/images/phoneScreenshots/screenshot03.jpg"],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"netguard",name:"NetGuard",repo:"M66B/NetGuard",packageId:"eu.faircode.netguard",curated:!0,category:"privasi-keamanan",status:"jarang",license:"GPL-3.0",apkSizeMb:4.9,apkDirect:!0,apkArchNote:"APK sangat ringan (4.9 MB) di GitHub Releases",fdroidUrl:"https://f-droid.org/packages/eu.faircode.netguard/",izzyUrl:null,latestVersion:"v2.327",latestReleaseDate:"2026-02-14",lastCommitDate:"2026-04-03",stars:8200,recentMomentum:"Stabil",activitySeries:[3,2,1,2,1,2,1,0,1,0,1,0],issueHealth:{open:18,closed90d:4,medianResponseDays:14},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Firewall sederhana dan ultra-ringan tanpa akses root untuk memblokir Wi-Fi/seluler tiap aplikasi.",summary10s:{fungsi:"Memutuskan akses internet (Wi-Fi atau data seluler) untuk aplikasi tertentu secara mudah tanpa root.",cocokUntuk:"Ponsel RAM kecil atau pengguna yang butuh pemutus internet sederhana tanpa pengaturan rumit.",catatan:"Kode proyek sudah sangat matang dan stabil sehingga jarang mendapat pembaruan baru; jika butuh filter DNS aktif lebih modern, pertimbangkan RethinkDNS."},features:["Ukuran APK hanya 4.9 MB, sangat hemat memori di ponsel lawas.","Sakelar sederhana per aplikasi untuk mengizinkan/memblokir Wi-Fi dan data seluler.","Opsi blokir akses internet saat layar ponsel terkunci.","Antarmuka langsung ke inti tanpa konfigurasi jaringan kompleks."],alternatives:["NoRoot Firewall","AFWall+"],keywords:["firewall ringan","blokir internet aplikasi","hemat kuota","ram kecil"],releases:[{version:"v2.327",date:"2026-02-14",sizeMb:4.9,notes:["Pembaruan target SDK dan perbaikan kompatibilitas notifikasi Android 15."]},{version:"v2.324",date:"2025-10-08",sizeMb:4.8,notes:["Pembaruan terjemahan dan perbaikan stabilitas layanan latar belakang."]},{version:"v2.321",date:"2025-05-19",sizeMb:4.8,notes:["Perbaikan minor ekspor aturan filter hosts."]}],iconUrl:"https://raw.githubusercontent.com/M66B/NetGuard/master/fastlane/metadata/android/en-US/images/icon.png",screenshots:["https://raw.githubusercontent.com/M66B/NetGuard/master/fastlane/metadata/android/en-US/images/phoneScreenshots/1.jpg","https://raw.githubusercontent.com/M66B/NetGuard/master/fastlane/metadata/android/en-US/images/phoneScreenshots/2.jpg","https://raw.githubusercontent.com/M66B/NetGuard/master/fastlane/metadata/android/en-US/images/phoneScreenshots/3.jpg"],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"vinyl-music-player",name:"Vinyl Music Player",repo:"VinylMusicPlayer/VinylMusicPlayer",packageId:"com.poupa.vinylmusicplayer",curated:!0,category:"media",status:"jarang",license:"GPL-3.0",apkSizeMb:6.2,apkDirect:!0,apkArchNote:"APK ringan 6.2 MB",fdroidUrl:"https://f-droid.org/packages/com.poupa.vinylmusicplayer/",izzyUrl:null,latestVersion:"v1.9.1",latestReleaseDate:"2026-01-25",lastCommitDate:"2026-03-11",stars:2100,recentMomentum:"Stabil",activitySeries:[2,1,2,1,1,2,1,0,1,0,0,1],issueHealth:{open:105,closed90d:3,medianResponseDays:21},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Pemutar musik lokal klasik bergaya Material Design (penerus Phonograph) yang ringan dan bebas iklan.",summary10s:{fungsi:"Memutar file musik luring dengan penjelajahan folder, equalizer, dan editor tag dasar.",cocokUntuk:"Pengguna Android versi lawas maupun baru yang menyukai tampilan klasik Phonograph.",catatan:"Pembaruan komunitas melambat; untuk pengembangan aktif dengan dukungan tag modern yang lebih lengkap, cek Auxio."},features:["Penjelajah folder penyimpanan musik langsung tanpa perlu antrean daftar putar rumit.","Editor tag ID3 dasar, timer tidur, dan widget pemutar klasik.","Sangat ringan (6.2 MB) dan langsung berjalan di perangkat spesifikasi rendah."],alternatives:["Phonograph","Retro Music Player","Pulsar"],keywords:["pemutar musik klasik","mp3 player ringan","pemutar folder lagu"],releases:[{version:"v1.9.1",date:"2026-01-25",sizeMb:6.2,notes:["Perbaikan pemuatan sampul album dan terjemahan bahasa komunitas."]},{version:"v1.9.0",date:"2025-08-14",sizeMb:6.1,notes:["Penyesuaian izin audio Android 14."]},{version:"v1.8.4",date:"2025-02-02",sizeMb:6,notes:["Perbaikan kestabilan widget layar kunci."]}],iconUrl:"https://raw.githubusercontent.com/VinylMusicPlayer/VinylMusicPlayer/master/app/src/main/ic_launcher-playstore.png",screenshots:["https://raw.githubusercontent.com/VinylMusicPlayer/VinylMusicPlayer/master/art/art.png"],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"openboard",name:"OpenBoard",repo:"openboard-team/openboard",packageId:"org.dslul.openboard.inputmethod.latin",curated:!0,category:"kustomisasi",status:"arsip",license:"GPL-3.0",apkSizeMb:9.8,apkDirect:!0,apkArchNote:"Rilis lama tersedia, namun pengembangan telah berhenti",fdroidUrl:"https://f-droid.org/packages/org.dslul.openboard.inputmethod.latin/",izzyUrl:null,latestVersion:"v1.4.5",latestReleaseDate:"2022-11-12",lastCommitDate:"2023-03-04",stars:5900,recentMomentum:"Berhenti",activitySeries:[3,2,1,0,0,0,0,0,0,0,0,0],issueHealth:{open:312,closed90d:0,medianResponseDays:null},docsChecklist:{readme:!0,licenseFile:!0,changelog:!1,reproducible:!0},tagline:"Papan ketik open-source populer berbasis AOSP yang kini tidak lagi dirawat pengembang aslinya.",summary10s:{fungsi:"Keyboard luring berbasis AOSP tanpa pelacakan Google.",cocokUntuk:"Catatan historis: tidak lagi disarankan untuk instalasi baru karena belum mendukung API Android terbaru.",catatan:"Meskipun memiliki banyak GitHub Stars, proyek ini berhenti sejak 2023. Gunakan penerus aktifnya: HeliBoard."},features:["Tata letak keyboard AOSP standar tanpa koneksi internet.","Mendukung kamus luring dasar dan mode gelap sederhana."],alternatives:["Gboard","SwiftKey"],keywords:["keyboard open source lama","openboard arsip"],archivedReason:"Repository tidak lagi diperbarui sejak awal 2023 dan tertinggal untuk kompatibilitas Android 14–16.",successorSlug:"heliboard",releases:[{version:"v1.4.5",date:"2022-11-12",sizeMb:9.8,notes:["Rilis terakhir dengan pembaruan tata letak emoji dan perbaikan minor."]},{version:"v1.4.4",date:"2022-08-19",sizeMb:9.7,notes:["Perbaikan tombol clipboard pada Android 12."]}],iconUrl:"https://raw.githubusercontent.com/openboard-team/openboard/master/fastlane/metadata/android/en-US/images/icon.png",screenshots:["https://raw.githubusercontent.com/openboard-team/openboard/master/fastlane/metadata/android/en-US/images/phoneScreenshots/1_en-US.png","https://raw.githubusercontent.com/openboard-team/openboard/master/fastlane/metadata/android/en-US/images/phoneScreenshots/2_en-US.png","https://raw.githubusercontent.com/openboard-team/openboard/master/fastlane/metadata/android/en-US/images/phoneScreenshots/3_en-US.png"],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"bromite",name:"Bromite",repo:"bromite/bromite",packageId:"org.bromite.bromite",curated:!0,category:"privasi-keamanan",status:"arsip",license:"GPL-3.0",apkSizeMb:96.4,apkDirect:!0,apkArchNote:"Versi Chromium lama (rentan celah keamanan browser)",fdroidUrl:null,izzyUrl:null,latestVersion:"v108.0.5359.156",latestReleaseDate:"2022-12-20",lastCommitDate:"2023-02-11",stars:4400,recentMomentum:"Berhenti",activitySeries:[4,2,1,0,0,0,0,0,0,0,0,0],issueHealth:{open:410,closed90d:0,medianResponseDays:null},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Peramban Chromium dengan fokus privasi & adblock yang telah dihentikan pada Chromium v108.",summary10s:{fungsi:"Peramban web Chromium tanpa pelacakan dengan pemblokir iklan bawaan.",cocokUntuk:"Peringatan keamanan: jangan dipakai untuk browsing harian karena mesin Chromium v108 sudah sangat usang.",catatan:"Meskipun masih sering muncul di daftar rekomendasi lama karena stars tinggi, beralihlah ke fork aktifnya: Cromite."},features:["Pemblokiran iklan bawaan dan pencegahan sidik jari peramban.","Mesin Chromium v108 yang tidak lagi menerima tambalan keamanan sejak akhir 2022."],alternatives:["Google Chrome","Brave"],keywords:["browser bromite","chromium privasi lama"],archivedReason:"Proyek berhenti pada Chromium 108 (Desember 2022). Menggunakan browser yang tertinggal tambalan keamanan berisiko tinggi.",successorSlug:"cromite",releases:[{version:"v108.0.5359.156",date:"2022-12-20",sizeMb:96.4,notes:["Rilis terakhir Bromite sebelum penghentian pengembangan."]}],iconUrl:"https://www.bromite.org/android-icon-192x192.png",screenshots:[],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"syncthing-official",name:"Syncthing-Android (Resmi)",repo:"syncthing/syncthing-android",packageId:"com.nutomic.syncthingandroid",curated:!0,category:"produktivitas",status:"arsip",license:"MPL-2.0",apkSizeMb:26.2,apkDirect:!0,apkArchNote:"Repository diarsipkan oleh maintainer resmi",fdroidUrl:"https://f-droid.org/packages/com.nutomic.syncthingandroid/",izzyUrl:null,latestVersion:"v1.27.9",latestReleaseDate:"2024-10-18",lastCommitDate:"2024-11-04",stars:5600,recentMomentum:"Berhenti",activitySeries:[5,4,3,2,1,0,0,0,0,0,0,0],issueHealth:{open:185,closed90d:0,medianResponseDays:null},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Aplikasi Android resmi proyek Syncthing yang telah dihentikan pada akhir 2024.",summary10s:{fungsi:"Pembungkus Android untuk mesin sinkronisasi berkas P2P Syncthing.",cocokUntuk:"Pengguna lama yang perlu bermigrasi agar tetap kompatibel dengan Android versi terbaru dan protokol Syncthing.",catatan:"Pengembang resmi mengarsipkan repo ini karena keterbatasan sumber daya. Migrasi aman ke Syncthing-Fork."},features:["Sinkronisasi P2P antar perangkat tanpa server pusat.","Dukungan konfigurasi dapat diekspor untuk diimpor langsung ke Syncthing-Fork."],alternatives:["Google Drive","Dropbox"],keywords:["syncthing resmi arsip","sinkronisasi p2p lama"],archivedReason:"Resmi dihentikan dan diarsipkan oleh tim Syncthing pada akhir 2024.",successorSlug:"syncthing-fork",releases:[{version:"v1.27.9",date:"2024-10-18",sizeMb:26.2,notes:["Pengumuman penghentian pemeliharaan aplikasi Syncthing-Android resmi."]}],iconUrl:"https://raw.githubusercontent.com/syncthing/syncthing-android/main/app/src/main/play/listings/en-GB/graphics/icon/icon.png",screenshots:["https://raw.githubusercontent.com/syncthing/syncthing-android/main/app/src/main/play/listings/en-GB/graphics/phone-screenshots/screenshot_phone_1.png","https://raw.githubusercontent.com/syncthing/syncthing-android/main/app/src/main/play/listings/en-GB/graphics/phone-screenshots/screenshot_phone_2.png","https://raw.githubusercontent.com/syncthing/syncthing-android/main/app/src/main/play/listings/en-GB/graphics/phone-screenshots/screenshot_phone_3.png"],dataSource:"Metadata GitHub API + Kurasi Manual"},{slug:"keepassdx",name:"KeePassDX",repo:"Kunzisoft/KeePassDX",packageId:"com.kunzisoft.keepass.libre",curated:!0,category:"privasi-keamanan",status:"aktif",license:"GPL-3.0",apkSizeMb:16,apkDirect:!0,apkArchNote:"APK resmi tersedia di GitHub Releases, F-Droid, dan IzzyOnDroid",fdroidUrl:"https://f-droid.org/packages/com.kunzisoft.keepass.libre/",izzyUrl:"https://apt.izzysoft.de/fdroid/index/apk/com.kunzisoft.keepass.libre",latestVersion:"4.5.9",latestReleaseDate:"2026-11-28",lastCommitDate:"2026-12-06",stars:5200,recentMomentum:"+21% / 90h",activitySeries:[7,8,7,9,8,10,9,10,11,10,12,11],issueHealth:{open:142,closed90d:88,medianResponseDays:3},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Pengelola kata sandi luring format .kdbx terenkripsi dengan isi otomatis (autofill) dan biometrik.",summary10s:{fungsi:"Menyimpan kata sandi, kartu, dan kunci passkey dalam satu berkas terenkripsi .kdbx milik Anda sendiri.",cocokUntuk:"Pengguna yang ingin meninggalkan Google Password Manager/LastPass tanpa bergantung pada server cloud berlangganan.",catatan:"Gunakan Syncthing-Fork atau Nextcloud jika ingin menyinkronkan berkas .kdbx antar HP dan laptop."},features:["Mendukung autofill kata sandi langsung di aplikasi dan peramban Android.","Membuka brankas .kdbx dengan sidik jari atau YubiKey tanpa mengirim data ke internet.","Generator kata sandi acak dan penghitung kode TOTP bawaan.","Kompatibel penuh dengan KeePassXC di Windows, Linux, dan macOS."],alternatives:["Google Password Manager","1Password","LastPass","Dashlane"],keywords:["password manager","pengelola sandi","brankas password offline","simpan password aman","keepass"],releases:[{version:"4.5.9",date:"2026-11-28",sizeMb:16,notes:["Penyempurnaan integrasi passkeys dan autofill pada Android 15–16."]},{version:"4.5.5",date:"2026-09-21",sizeMb:15.8,notes:["Peningkatan kecepatan indeksasi grup kata sandi besar."]}],iconUrl:"https://f-droid.org/repo/com.kunzisoft.keepass.libre/en-US/icon_eLwXEQD9l2URrUS3t8esDXnsKGBaH02E-ddEYhV_i7Q=.png",screenshots:["https://f-droid.org/repo/com.kunzisoft.keepass.libre/en-US/phoneScreenshots/screen1.png","https://f-droid.org/repo/com.kunzisoft.keepass.libre/en-US/phoneScreenshots/screen2.png","https://f-droid.org/repo/com.kunzisoft.keepass.libre/en-US/phoneScreenshots/screen3.png"],dataSource:"Metadata GitHub + F-Droid API + Kurasi Manual"},{slug:"canta",name:"Canta",repo:"samolego/Canta",packageId:"io.github.samolego.canta",curated:!0,category:"utilitas",status:"aktif",license:"LGPL-3.0",apkSizeMb:4.5,apkDirect:!0,apkArchNote:"APK ultra-ringan 4.5 MB (memerlukan Shizuku tanpa root)",fdroidUrl:"https://f-droid.org/packages/io.github.samolego.canta/",izzyUrl:"https://apt.izzysoft.de/fdroid/index/apk/io.github.samolego.canta",latestVersion:"3.2.2",latestReleaseDate:"2026-11-30",lastCommitDate:"2026-12-06",stars:4400,recentMomentum:"+35% / 90h",activitySeries:[5,7,8,9,10,9,11,12,12,13,14,14],issueHealth:{open:34,closed90d:61,medianResponseDays:2},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Hapus aplikasi bawaan pabrik (bloatware) langsung dari ponsel tanpa akses root dan tanpa PC.",summary10s:{fungsi:"Menonaktifkan atau mencopot paket sistem/bloatware dengan label keamanan (Recommended/Advanced) bersama Shizuku.",cocokUntuk:"Pengguna ponsel Xiaomi, Samsung, Oppo, atau Vivo yang ingin membersihkan aplikasi bawaan tanpa colok laptop.",catatan:"Wajib memasang & mengaktifkan layanan Shizuku lewat Debugging Nirkabel Android; selalu baca label keamanan sebelum menghapus paket sistem."},features:["Menampilkan rekomendasi keamanan (Safe / Recommended) dari daftar Universal Android Debloater.","Mendukung pemasangan ulang aplikasi sistem yang terhapus dengan satu ketukan.","Ukuran APK hanya 4.5 MB tanpa iklan maupun pelacakan.","Bekerja tanpa PC dan tanpa root melalui API Shizuku."],alternatives:["Universal Android Debloater","ADB AppControl","Package Disabler"],keywords:["debloat hp","hapus bloatware tanpa root","hapus aplikasi bawaan","shizuku","bersihkan hp baru"],releases:[{version:"3.2.2",date:"2026-11-30",sizeMb:4.5,notes:["Pembaruan basis data paket bloatware terbaru serta fitur ekspor preset aplikasi."]},{version:"3.1.0",date:"2026-09-14",sizeMb:4.3,notes:["Penambahan filter aplikasi berdasarkan tingkat risiko penghapusan."]}],iconUrl:"https://f-droid.org/repo/io.github.samolego.canta/en-US/icon_Le6UT5Ar_Guj_DTgy5cT_Y9pKR9WdkPN3FCYwKtiq84=.png",screenshots:["https://f-droid.org/repo/io.github.samolego.canta/en-US/phoneScreenshots/screenshot-app-description.png","https://f-droid.org/repo/io.github.samolego.canta/en-US/phoneScreenshots/screenshot-create-preset.png","https://f-droid.org/repo/io.github.samolego.canta/en-US/phoneScreenshots/screenshot-import-preset.png"],dataSource:"Metadata GitHub + F-Droid API + Kurasi Manual"},{slug:"droid-ify",name:"Droid-ify",repo:"Droid-ify/client",packageId:"com.looker.droidify",curated:!0,category:"utilitas",status:"aktif",license:"GPL-3.0",apkSizeMb:5.7,apkDirect:!0,apkArchNote:"APK ringan 5.7 MB dengan dukungan Shizuku",fdroidUrl:"https://f-droid.org/packages/com.looker.droidify/",izzyUrl:"https://apt.izzysoft.de/fdroid/index/apk/com.looker.droidify",latestVersion:"0.7.8",latestReleaseDate:"2026-12-01",lastCommitDate:"2026-12-07",stars:4900,recentMomentum:"+22% / 90h",activitySeries:[6,7,8,7,9,8,10,9,11,10,12,12],issueHealth:{open:68,closed90d:79,medianResponseDays:3},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Klien F-Droid Material You cepat berukuran 5.7 MB lengkap dengan daftar repo IzzyOnDroid bawaan.",summary10s:{fungsi:"Menjelajah, memasang, dan memperbarui aplikasi dari F-Droid serta IzzyOnDroid dengan antarmuka modern yang jauh lebih cepat.",cocokUntuk:"Pengguna yang merasa aplikasi F-Droid resmi lambat sinkronisasinya atau tampilannya kaku.",catatan:"Sudah menyertakan repositori IzzyOnDroid secara bawaan (tinggal aktifkan sakelar di menu Repositories)."},features:["Sinkronisasi indeks repositori cepat berbasis Kotlin modern.","Mendukung pembaruan aplikasi di latar belakang otomatis lewat Shizuku atau Session Installer.","Pencarian dan kategori bersih lengkap dengan keterangan izin & Anti-Features.","Ukuran sangat ringan (5.7 MB)."],alternatives:["Google Play Store","F-Droid Classic","Neo Store"],keywords:["toko f-droid modern","klien f-droid","pasang aplikasi foss","toko aplikasi open source"],releases:[{version:"0.7.8",date:"2026-12-01",sizeMb:5.7,notes:["Optimasi parser indeks-v2 F-Droid dan dukungan target Android 16."]},{version:"0.7.5",date:"2026-10-12",sizeMb:5.6,notes:["Perbaikan instalasi massal dan tampilan screenshot penuh."]}],iconUrl:"https://f-droid.org/repo/com.looker.droidify/en-US/icon_lApsnfhrMqGkCaW-IdnYwx86CUjdTutncPvXPJythaM=.png",screenshots:["https://f-droid.org/repo/com.looker.droidify/en-US/phoneScreenshots/1.png","https://f-droid.org/repo/com.looker.droidify/en-US/phoneScreenshots/2.png","https://f-droid.org/repo/com.looker.droidify/en-US/phoneScreenshots/3.png"],dataSource:"Metadata GitHub + F-Droid API + Kurasi Manual"},{slug:"kde-connect",name:"KDE Connect",repo:"network/kdeconnect-android",sourceUrl:"https://invent.kde.org/network/kdeconnect-android",packageId:"org.kde.kdeconnect_tp",curated:!0,category:"utilitas",status:"aktif",license:"GPL-3.0",apkSizeMb:7,apkDirect:!1,apkArchNote:"APK resmi dirilis melalui F-Droid dan repositori KDE",fdroidUrl:"https://f-droid.org/packages/org.kde.kdeconnect_tp/",izzyUrl:null,latestVersion:"1.37.6",latestReleaseDate:"2026-11-29",lastCommitDate:"2026-12-06",stars:1900,recentMomentum:"+18% / 90h",activitySeries:[7,8,7,8,9,8,9,10,9,10,11,10],issueHealth:{open:185,closed90d:112,medianResponseDays:3},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Integrasikan HP Android ke laptop Windows, Linux, atau macOS: sinkron notifikasi, clipboard, dan remote.",summary10s:{fungsi:"Menghubungkan ponsel dan komputer lewat Wi-Fi lokal untuk balas pesan, berbagi clipboard, kontrol media, dan kirim file.",cocokUntuk:"Pengguna laptop Windows/Linux/Mac yang ingin ekosistem terhubung seperti Apple Continuity tanpa server cloud.",catatan:"Pasang pendamping KDE Connect di komputer (atau GSConnect di Ubuntu/GNOME) dan hubungkan ke jaringan Wi-Fi yang sama."},features:["Sinkronisasi notifikasi ponsel langsung ke layar laptop dan balas pesan dari PC.","Kirim berkas, tautan, serta salin-tempel clipboard otomatis antar perangkat.","Jadikan layar ponsel sebagai touchpad, keyboard nirkabel, atau remote presentasi.","Tampilkan status baterai ponsel dan bunyikan HP yang terselip."],alternatives:["Microsoft Phone Link","Pushbullet","AirDroid"],keywords:["hubungkan hp ke laptop","sinkron notifikasi pc","remote komputer","kirim clipboard","phone link"],releases:[{version:"1.37.6",date:"2026-11-29",sizeMb:7,notes:["Peningkatan stabilitas sinkronisasi clipboard dan kontrol media jarak jauh."]}],iconUrl:"https://f-droid.org/repo/org.kde.kdeconnect_tp/en-US/icon_XJXXjUP0BrUH-hGNaCgoKnwUsJ0c2QNgTdISfc_KivI=.png",screenshots:["https://f-droid.org/repo/org.kde.kdeconnect_tp/en-US/phoneScreenshots/1_en-US.png","https://f-droid.org/repo/org.kde.kdeconnect_tp/en-US/phoneScreenshots/2_en-US.png","https://f-droid.org/repo/org.kde.kdeconnect_tp/en-US/phoneScreenshots/3_en-US.png"],dataSource:"Metadata GitLab KDE + F-Droid API + Kurasi Manual"},{slug:"vlc",name:"VLC for Android",repo:"videolan/vlc-android",sourceUrl:"https://code.videolan.org/videolan/vlc-android",packageId:"org.videolan.vlc",curated:!0,category:"media",status:"aktif",license:"GPL-3.0",apkSizeMb:49.1,apkDirect:!1,apkArchNote:"APK resmi tersedia di F-Droid dan situs VideoLAN",fdroidUrl:"https://f-droid.org/packages/org.videolan.vlc/",izzyUrl:null,latestVersion:"3.7.2",latestReleaseDate:"2026-11-26",lastCommitDate:"2026-12-06",stars:3200,recentMomentum:"+17% / 90h",activitySeries:[7,8,8,9,8,9,10,9,10,11,10,11],issueHealth:{open:310,closed90d:145,medianResponseDays:4},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Pemutar video dan audio universal lintas format (MKV, MP4, FLAC, jaringan SMB) tanpa iklan.",summary10s:{fungsi:"Memutar hampir semua format video, subtitle, dan berkas audio maupun streaming jaringan lokal SMB/DLNA.",cocokUntuk:"Pengguna yang ingin mengganti MX Player/KMPlayer yang penuh iklan dengan pemutar serba bisa tepercaya.",catatan:"Ukuran APK sekitar 49 MB karena menyertakan dekoder lengkap tanpa perlu mengunduh codec tambahan."},features:["Mendukung hampir semua format video & subtitle (ASS, SRT, MKV, HEVC, AV1).","Pemutaran berkas video langsung dari server lokal SMB, FTP, dan SFTP.","Gestur kontrol kecerahan, volume, Picture-in-Picture, dan kecepatan putar.","Bebas iklan, bebas telemetri, dan mendukung Android TV."],alternatives:["MX Player","KMPlayer","GOM Player"],keywords:["pemutar video offline","putar mkv subtitle","pemutar media lengkap","pengganti mx player"],releases:[{version:"3.7.2",date:"2026-11-26",sizeMb:49.1,notes:["Peningkatan dukungan akselerasi perangkat keras AV1 dan penjelajahan jaringan SMBv3."]}],iconUrl:"https://f-droid.org/repo/org.videolan.vlc/en-US/icon_yAfSvPRJukZzMMfUzvbYqwaD1XmHXNtiPBtuPVHW-6s=.png",screenshots:["https://f-droid.org/repo/org.videolan.vlc/en-US/phoneScreenshots/00.png","https://f-droid.org/repo/org.videolan.vlc/en-US/phoneScreenshots/01.png","https://f-droid.org/repo/org.videolan.vlc/en-US/phoneScreenshots/02.png"],dataSource:"Metadata VideoLAN + F-Droid API + Kurasi Manual"},{slug:"mj-pdf",name:"MJ PDF",repo:"mudlej_android/mj_pdf_reader",sourceUrl:"https://gitlab.com/mudlej_android/mj_pdf_reader",packageId:"com.gitlab.mudlej.MjPdfReader",curated:!0,category:"produktivitas",status:"aktif",license:"GPL-3.0",apkSizeMb:9.7,apkDirect:!1,apkArchNote:"APK ringan 9.7 MB di F-Droid, IzzyOnDroid, dan GitLab Releases",fdroidUrl:"https://f-droid.org/packages/com.gitlab.mudlej.MjPdfReader/",izzyUrl:"https://apt.izzysoft.de/fdroid/index/apk/com.gitlab.mudlej.MjPdfReader",latestVersion:"3.2.1",latestReleaseDate:"2026-11-20",lastCommitDate:"2026-12-03",stars:980,recentMomentum:"+14% / 90h",activitySeries:[4,5,6,5,6,7,6,8,7,8,8,9],issueHealth:{open:28,closed90d:31,medianResponseDays:4},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Pembaca dokumen PDF cepat di bawah 10 MB, bebas iklan, tanpa izin internet, dan mendukung mode baca teks.",summary10s:{fungsi:"Membuka dokumen PDF, buku digital, dan materi kuliah secara cepat dengan pencarian teks dan penanda halaman.",cocokUntuk:"Mahasiswa dan pengguna harian yang lelah dengan aplikasi pembaca PDF berat seperti Adobe Acrobat/WPS.",catatan:"Sangat ringan (9.7 MB) dan fokus untuk membaca serta mencari teks di PDF secara luring."},features:["Cepat membuka dokumen ratusan halaman dengan dukungan daftar isi dan penanda.","Mode baca ramah mata (terang/gelap) serta pencarian teks penuh.","Berbagi bagian PDF atau menyalin teks dengan rapi tanpa watermark.","Tanpa iklan, tanpa langganan berbayar, dan tidak memerlukan izin jaringan."],alternatives:["Adobe Acrobat Reader","WPS Office","Foxit PDF","Xodo"],keywords:["pembaca pdf ringan","buka pdf tanpa iklan","pdf viewer offline","baca ebook pdf"],releases:[{version:"3.2.1",date:"2026-11-20",sizeMb:9.7,notes:["Peningkatan kecepatan rendering halaman beresolusi tinggi dan perbaikan mode layar penuh."]}],iconUrl:"https://f-droid.org/repo/com.gitlab.mudlej.MjPdfReader/en-US/icon_xrlVyLPU9WIzd23XTSwS-SfSHhD9LnTxMQSxV-fMgfU=.png",screenshots:["https://f-droid.org/repo/com.gitlab.mudlej.MjPdfReader/en-US/phoneScreenshots/01_home_recent.png","https://f-droid.org/repo/com.gitlab.mudlej.MjPdfReader/en-US/phoneScreenshots/01_reader_light.png","https://f-droid.org/repo/com.gitlab.mudlej.MjPdfReader/en-US/phoneScreenshots/02_home_library.png"],dataSource:"Metadata GitLab + F-Droid API + Kurasi Manual"},{slug:"koreader",name:"KOReader",repo:"koreader/koreader",packageId:"org.koreader.launcher.fdroid",curated:!0,category:"pendidikan-catatan",status:"aktif",license:"AGPL-3.0",apkSizeMb:29.3,apkDirect:!0,apkArchNote:"APK resmi tersedia di GitHub Releases & F-Droid",fdroidUrl:"https://f-droid.org/packages/org.koreader.launcher.fdroid/",izzyUrl:null,latestVersion:"v2026.07.1",latestReleaseDate:"2026-11-10",lastCommitDate:"2026-12-06",stars:19400,recentMomentum:"+21% / 90h",activitySeries:[7,8,9,8,9,10,9,10,11,10,12,11],issueHealth:{open:390,closed90d:210,medianResponseDays:2},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Pembaca e-book (EPUB, PDF, DJVU, CBZ) sangat fleksibel dengan pemotongan margin PDF dan kamus luring.",summary10s:{fungsi:"Membaca buku digital EPUB dan PDF ilmiah/jurnal di ponsel maupun tablet dengan kontrol tata letak yang presisi.",cocokUntuk:"Pembaca buku rutin, peneliti, dan mahasiswa yang sering membaca PDF dua kolom atau e-book luring.",catatan:"Mendukung sinkronisasi progres baca via server KOReader atau OPDS dari perpustakaan Calibre pribadi."},features:["Mendukung EPUB, PDF, DJVU, FB2, MOBI, CBZ, dan dokumentasi teknis.","Pemotongan margin otomatis & reflow teks agar PDF jurnal nyaman dibaca di layar HP.","Integrasi kamus StarDict luring serta ekspor sorotan kutipan ke Markdown.","Antarmuka dioptimalkan baik untuk layar LCD/AMOLED maupun perangkat E-Ink."],alternatives:["Moon+ Reader","ReadEra","Amazon Kindle","Lithium"],keywords:["pembaca ebook","baca epub pdf","pembaca buku offline","baca komik cbz"],releases:[{version:"v2026.07.1",date:"2026-11-10",sizeMb:29.3,notes:["Pembaruan mesin rendering MuPDF dan penyempurnaan dukungan kamus luring."]}],iconUrl:"https://f-droid.org/repo/org.koreader.launcher.fdroid/en-US/icon_950Exj3O0279uwJDC5-JoCOH4m6toAw6lqyyhIv8LuA=.png",screenshots:["https://f-droid.org/repo/org.koreader.launcher.fdroid/en-US/phoneScreenshots/1.png","https://f-droid.org/repo/org.koreader.launcher.fdroid/en-US/phoneScreenshots/2.png","https://f-droid.org/repo/org.koreader.launcher.fdroid/en-US/phoneScreenshots/3.png"],dataSource:"Metadata GitHub + F-Droid API + Kurasi Manual"},{slug:"fossify-camera",name:"Fossify Camera",repo:"FossifyOrg/Camera",packageId:"org.fossify.camera",curated:!0,category:"media",status:"aktif",license:"GPL-3.0",apkSizeMb:9.8,apkDirect:!0,apkArchNote:"APK ringan 9.8 MB tanpa izin akses internet",fdroidUrl:"https://f-droid.org/packages/org.fossify.camera/",izzyUrl:"https://apt.izzysoft.de/fdroid/index/apk/org.fossify.camera",latestVersion:"1.5.0",latestReleaseDate:"2026-11-18",lastCommitDate:"2026-12-03",stars:680,recentMomentum:"+16% / 90h",activitySeries:[4,5,5,6,5,6,7,6,8,7,8,9],issueHealth:{open:31,closed90d:26,medianResponseDays:4},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Aplikasi kamera foto dan video ringan di bawah 10 MB tanpa iklan, tanpa AI paksa, dan tanpa akses jaringan.",summary10s:{fungsi:"Mengambil foto dan merekam video secara cepat menggunakan CameraX dengan opsi penyimpanan data lokasi EXIF.",cocokUntuk:"Pengguna yang ingin kamera bersih bebas filter AI berlebihan atau sebagai pelengkap Fossify Gallery.",catatan:"Sangat ringan dan tidak meminta izin internet sama sekali; kualitas pemrosesan mengikuti API CameraX perangkat."},features:["Pengambilan foto dan perekaman video dengan antarmuka bersih tanpa iklan.","Sakelar opsi untuk menyertakan atau menonaktifkan lokasi GPS (EXIF) di foto.","Timer, lampu kilat, dan penyimpanan folder kustom langsung terhubung ke Fossify Gallery.","Ukuran kurang dari 10 MB dan tanpa izin jaringan."],alternatives:["Google Camera","Open Camera","Kamera Bawaan"],keywords:["kamera ringan","foto tanpa bloat","kamera privasi","kamera tanpa gps"],releases:[{version:"1.5.0",date:"2026-11-18",sizeMb:9.8,notes:["Pembaruan pustaka CameraX dan penyempurnaan tombol zoom cepat."]}],iconUrl:"https://f-droid.org/repo/org.fossify.camera/en-US/icon_kolFtSjEMjV8-wZgF2_EmQrTSKTYd3XTu-5azf3iCc0=.png",screenshots:["https://f-droid.org/repo/org.fossify.camera/en-US/phoneScreenshots/1_en-US.png","https://f-droid.org/repo/org.fossify.camera/en-US/phoneScreenshots/2_en-US.png","https://f-droid.org/repo/org.fossify.camera/en-US/phoneScreenshots/3_en-US.png"],dataSource:"Metadata GitHub + F-Droid API + Kurasi Manual"},{slug:"feeder",name:"Feeder",repo:"spacecowboy/Feeder",packageId:"com.nononsenseapps.feeder",curated:!0,category:"pendidikan-catatan",status:"aktif",license:"GPL-3.0",apkSizeMb:58.3,apkDirect:!0,apkArchNote:"APK resmi tersedia di GitHub Releases & F-Droid",fdroidUrl:"https://f-droid.org/packages/com.nononsenseapps.feeder/",izzyUrl:null,latestVersion:"2.25.0",latestReleaseDate:"2026-11-24",lastCommitDate:"2026-12-05",stars:2600,recentMomentum:"+15% / 90h",activitySeries:[5,6,5,6,7,6,7,8,7,8,9,8],issueHealth:{open:54,closed90d:44,medianResponseDays:3},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Pembaca berita dan blog berbasis RSS/Atom tanpa akun, tanpa algoritma rekomendasi, dan mendukung baca luring.",summary10s:{fungsi:"Mengumpulkan artikel dari blog, media berita, dan kanal YouTube/Substack lewat RSS langsung ke ponsel.",cocokUntuk:"Pembaca yang ingin mengikuti berita dan tulisan favorit secara tenang tanpa algoritma media sosial.",catatan:"Semua feed disimpan lokal dan dapat diekspor sebagai file OPML standar."},features:["Mengunduh teks penuh artikel secara otomatis agar tetap bisa dibaca saat luring.","Mendukung text-to-speech untuk mendengarkan artikel seperti podcast.","Antarmuka Material You bersih dengan penanda artikel belum dibaca dan filter topik.","Impor dan ekspor daftar langganan OPML tanpa wajib login server pihak ketiga."],alternatives:["Feedly","Google News","Inoreader","Flipboard"],keywords:["pembaca rss","berita tanpa algoritma","baca artikel offline","rss reader"],releases:[{version:"2.25.0",date:"2026-11-24",sizeMb:58.3,notes:["Peningkatan ekstraktor teks artikel penuh dan penghematan sinkronisasi latar belakang."]}],iconUrl:"https://f-droid.org/repo/com.nononsenseapps.feeder/en-US/icon_Ab31f6rFiG70NRqjyOH87znJd2y38yiEg2Tz_lY791w=.png",screenshots:["https://f-droid.org/repo/com.nononsenseapps.feeder/en-US/phoneScreenshots/1_en-US.png","https://f-droid.org/repo/com.nononsenseapps.feeder/en-US/phoneScreenshots/1_en-US_phone_portrait_light_list.png","https://f-droid.org/repo/com.nononsenseapps.feeder/en-US/phoneScreenshots/2_en-US.png"],dataSource:"Metadata GitHub + F-Droid API + Kurasi Manual"},{slug:"fennec",name:"Fennec F-Droid",repo:"mozilla-mobile/firefox-android",sourceUrl:"https://hg.mozilla.org/mozilla-central/file/tip/mobile/android",packageId:"org.mozilla.fennec_fdroid",curated:!0,category:"privasi-keamanan",status:"aktif",license:"MPL-2.0",apkSizeMb:125.6,apkDirect:!1,apkArchNote:"Build F-Droid bebas telemetri dari kode sumber Firefox Android",fdroidUrl:"https://f-droid.org/packages/org.mozilla.fennec_fdroid/",izzyUrl:null,latestVersion:"161.0.0",latestReleaseDate:"2026-12-02",lastCommitDate:"2026-12-06",stars:3400,recentMomentum:"+20% / 90h",activitySeries:[8,9,8,9,10,9,10,11,10,11,12,11],issueHealth:{open:120,closed90d:95,medianResponseDays:4},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Peramban Firefox versi F-Droid yang dibersihkan dari modul telemetri Mozilla & mendukung ekstensi uBlock Origin.",summary10s:{fungsi:"Menjelajah internet dengan mesin Gecko Firefox sekaligus memasang pengaya penuh seperti uBlock Origin di Android.",cocokUntuk:"Pengguna yang ingin kekuatan ekstensi pemblokir iklan terbaik di peramban HP tanpa telemetri bawaan Play Store.",catatan:"Ukuran paket besar (~125 MB untuk build universal F-Droid) karena membawa mesin peramban Gecko lengkap."},features:["Mendukung penuh pengaya Firefox Android termasuk uBlock Origin dan Dark Reader.","Dihapuskan dari pelacak telemetri komersial dan layanan analitik pihak ketiga.","Mendukung Firefox Sync (opsional) serta bilah alamat di bagian bawah layar.","Menerima pembaruan mesin keamanan Firefox secara berkala melalui F-Droid."],alternatives:["Google Chrome","Firefox Play Store","Opera","Microsoft Edge"],keywords:["browser ekstensi ublock","peramban firefox privasi","firefox f-droid","browser tanpa telemetri"],releases:[{version:"161.0.0",date:"2026-12-02",sizeMb:125.6,notes:["Pembaruan basis mesin Firefox terbaru dan penambalan keamanan web rutin."]}],iconUrl:"https://f-droid.org/repo/org.mozilla.fennec_fdroid/en-US/icon_RCxqbONQXgoTeWvoYAQjC0nmDVTlBoCXvzZ1Rx27gRM=.png",screenshots:["https://f-droid.org/repo/org.mozilla.fennec_fdroid/en-US/phoneScreenshots/1.png","https://f-droid.org/repo/org.mozilla.fennec_fdroid/en-US/phoneScreenshots/2.png","https://f-droid.org/repo/org.mozilla.fennec_fdroid/en-US/phoneScreenshots/3.png"],dataSource:"Metadata F-Droid API + Kurasi Manual"},{slug:"ente-auth",name:"Ente Auth",repo:"ente-io/ente",packageId:"io.ente.auth",curated:!0,category:"privasi-keamanan",status:"aktif",license:"AGPL-3.0",apkSizeMb:62.4,apkDirect:!0,apkArchNote:"APK resmi tersedia di GitHub Releases & F-Droid",fdroidUrl:"https://f-droid.org/packages/io.ente.auth/",izzyUrl:null,latestVersion:"4.4.26",latestReleaseDate:"2026-11-27",lastCommitDate:"2026-12-06",stars:16200,recentMomentum:"+30% / 90h",activitySeries:[7,8,9,10,9,11,10,12,11,13,12,13],issueHealth:{open:185,closed90d:140,medianResponseDays:2},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Aplikasi 2FA open-source dengan opsi sinkronisasi terenkripsi end-to-end lintas HP, web, dan desktop.",summary10s:{fungsi:"Menghasilkan kode OTP 2FA dengan pilihan pemakaian murni luring atau sinkronisasi cloud terenkripsi gratis.",cocokUntuk:"Pengguna yang ingin beralih dari Authy agar kode 2FA otomatis tersinkron aman antar perangkat.",catatan:"Jika ingin 100% lokal tanpa akun sama sekali, pilih Aegis Authenticator; Ente Auth unggul untuk sinkronisasi lintas platform."},features:["Dapat digunakan murni secara luring maupun dengan cadangan terenkripsi E2EE.","Tersedia untuk Android, iOS, Windows, macOS, Linux, dan antarmuka Web.","Impor mudah dari Google Authenticator, Authy, Aegis, dan Bitwarden.","Ketuk kode untuk menyalin sekaligus melihat kode berikutnya secara instan."],alternatives:["Google Authenticator","Authy","Microsoft Authenticator"],keywords:["2fa sinkron terenkripsi","kode otp lintas perangkat","autentikator cloud e2ee","pengganti authy"],releases:[{version:"4.4.26",date:"2026-11-27",sizeMb:62.4,notes:["Peningkatan kecepatan pemindaian QR dan widget daftar token cepat."]}],iconUrl:"https://f-droid.org/repo/io.ente.auth/en-US/icon_3cmPEcs1UUpIdp1eaCaDoLcfJKi87TAaHyYjJJ6hBj0=.png",screenshots:["https://f-droid.org/repo/io.ente.auth/en-US/phoneScreenshots/1.jpg","https://f-droid.org/repo/io.ente.auth/en-US/phoneScreenshots/2.jpg","https://f-droid.org/repo/io.ente.auth/en-US/phoneScreenshots/3.jpg"],dataSource:"Metadata GitHub + F-Droid API + Kurasi Manual"},{slug:"termux",name:"Termux",repo:"termux/termux-app",packageId:"com.termux",curated:!0,category:"utilitas",status:"aktif",license:"GPL-3.0",apkSizeMb:109.6,apkDirect:!0,apkArchNote:"Pasang dari GitHub Releases atau F-Droid (jangan dari Play Store)",fdroidUrl:"https://f-droid.org/packages/com.termux/",izzyUrl:null,latestVersion:"0.119.0-beta.3",latestReleaseDate:"2026-11-12",lastCommitDate:"2026-12-06",stars:39800,recentMomentum:"+23% / 90h",activitySeries:[8,9,9,10,10,11,10,11,12,11,13,12],issueHealth:{open:240,closed90d:180,medianResponseDays:2},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Emulator terminal Linux lengkap dengan manajer paket apt untuk menjalankan Python, Git, SSH, dan Node.js di Android.",summary10s:{fungsi:"Menghadirkan lingkungan baris perintah Linux lengkap tanpa akses root langsung di ponsel Android.",cocokUntuk:"Power user, pelajar pemrograman, dan sysadmin yang perlu SSH, skrip otomasi, atau Git di perjalanan.",catatan:"Selalu pasang dari F-Droid atau GitHub Releases; paket di Play Store bukan kanal utama untuk repositori paket terbaru."},features:["Manajer paket `pkg` / `apt` berisi ribuan perkakas (OpenSSH, Python, Node.js, Git, FFmpeg).","Berjalan tanpa root dan mendukung koneksi ke penyimpanan internal ponsel.","Mendukung tombol pintasan Ctrl/Alt/Esc serta pemasangan plugin Termux:API.","Cocok untuk mengelola server jarak jauh atau menjalankan skrip otomasi lokal."],alternatives:["JuiceSSH","Termius","ConnectBot"],keywords:["terminal linux android","ssh client","coding di hp","python git android","cli android"],releases:[{version:"0.119.0-beta.3",date:"2026-11-12",sizeMb:109.6,notes:["Penyempurnaan dukungan bootstrapping paket dan kompatibilitas Android 15–16."]}],iconUrl:"https://f-droid.org/repo/com.termux/en-US/icon_7jMZ7XD80oeucmGEaTwktIRZexLtGWvJfKdVD6Wu2SI=.png",screenshots:["https://f-droid.org/repo/com.termux/en-US/phoneScreenshots/1.jpg","https://f-droid.org/repo/com.termux/en-US/phoneScreenshots/2.jpg","https://f-droid.org/repo/com.termux/en-US/phoneScreenshots/3.jpg"],dataSource:"Metadata GitHub + F-Droid API + Kurasi Manual"},{slug:"joplin",name:"Joplin",repo:"laurent22/joplin",packageId:"net.cozic.joplin",curated:!0,category:"pendidikan-catatan",status:"aktif",license:"MIT",apkSizeMb:147.9,apkDirect:!0,apkArchNote:"APK resmi tersedia di GitHub Releases & F-Droid",fdroidUrl:"https://f-droid.org/packages/net.cozic.joplin/",izzyUrl:null,latestVersion:"3.7.14",latestReleaseDate:"2026-11-28",lastCommitDate:"2026-12-06",stars:47200,recentMomentum:"+19% / 90h",activitySeries:[7,8,8,9,9,10,9,10,11,10,11,11],issueHealth:{open:580,closed90d:260,medianResponseDays:3},docsChecklist:{readme:!0,licenseFile:!0,changelog:!0,reproducible:!0},tagline:"Aplikasi catatan dan daftar tugas Markdown terenkripsi yang bisa disinkronkan lewat Nextcloud, WebDAV, atau Dropbox.",summary10s:{fungsi:"Menulis catatan terstruktur dalam buku catatan (notebook), melampirkan PDF/gambar, dan menyinkronkannya dengan enkripsi E2EE.",cocokUntuk:"Pengguna yang mencari alternatif Evernote/OneNote lengkap dengan sinkronisasi lintas desktop dan ponsel.",catatan:"Jika menginginkan catatan ringan berbasis folder tanpa database khusus, pertimbangkan Markor."},features:["Enkripsi End-to-End (E2EE) untuk catatan sebelum disinkronkan ke Nextcloud/WebDAV/S3.","Mendukung editor Markdown, daftar periksa, lampiran berkas, dan rumus matematika.","Impor penuh arsip catatan dari Evernote (.enex) dan Markdown.","Tersedia untuk Android, iOS, Windows, macOS, dan Linux."],alternatives:["Evernote","OneNote","Notion","Apple Notes"],keywords:["catatan sinkron terenkripsi","catatan markdown","catatan offline","pengganti evernote"],releases:[{version:"3.7.14",date:"2026-11-28",sizeMb:147.9,notes:["Peningkatan performa pencarian di buku catatan besar dan penyempurnaan editor seluler."]}],iconUrl:"https://f-droid.org/repo/net.cozic.joplin/en-US/icon_4ZwOYOFQVDhqRaKMUYxpj6hJJLijV8EYZJ7gWBML6ZM=.png",screenshots:["https://f-droid.org/repo/net.cozic.joplin/en-US/phoneScreenshots/01.png","https://f-droid.org/repo/net.cozic.joplin/en-US/phoneScreenshots/02.png"],dataSource:"Metadata GitHub + F-Droid API + Kurasi Manual"}],Ra={16:"Android 4.1",17:"Android 4.2",18:"Android 4.3",19:"Android 4.4",21:"Android 5.0",22:"Android 5.1",23:"Android 6.0",24:"Android 7.0",25:"Android 7.1",26:"Android 8.0",27:"Android 8.1",28:"Android 9",29:"Android 10",30:"Android 11",31:"Android 12",32:"Android 12L",33:"Android 13",34:"Android 14",35:"Android 15",36:"Android 16",37:"Android 16+"},Ia={NonFreeNet:{label:"Layanan Jaringan Eksternal",detail:"Terhubung ke layanan daring atau API pihak ketiga (seperti YouTube, server API eksternal, atau peta daring)."},NonFreeDep:{label:"Dependensi Non-Bebas",detail:"Memuat komponen pustaka biner yang tidak sepenuhnya berlisensi bebas."},NonFreeAdd:{label:"Pengaya Non-Bebas",detail:"Menyarankan atau mendukung pemasangan pengaya tambahan yang tidak sepenuhnya bebas."},NonFreeAssets:{label:"Aset Media Terbatas",detail:"Sebagian aset gambar/audio memiliki batasan lisensi distribusi."},UpstreamNonFree:{label:"Kode Hulu Tidak Sepenuhnya Bebas",detail:"Sebagian dependensi hulu proyek memiliki komponen berlisensi tertutup."},Tracking:{label:"Telemetri / Pelacakan",detail:"Aplikasi melaporkan sebagian statistik pemakaian atau crash ke server pengembang."},Ads:{label:"Menampilkan Iklan",detail:"Menampilkan iklan atau promosi di dalam antarmuka aplikasi."},KnownVuln:{label:"Celah Keamanan Tercatat",detail:"Versi ini tercatat memiliki kerentanan keamanan yang belum ditambal."},NoSourceSince:{label:"Kode Terbaru Belum Dirilis",detail:"Kode sumber versi terbaru belum dipublikasikan penuh oleh pengembang."},DisabledAlgorithm:{label:"Fitur Dikurangi",detail:"Sebagian modul berhak paten dinonaktifkan dari build ini."},TetheredNet:{label:"Bergantung Layanan Pusat",detail:"Bergantung pada satu server atau layanan pusat milik pengembang."},NSFW:{label:"Konten Dewasa (18+)",detail:"Aplikasi atau kontennya ditujukan khusus pengguna dewasa."}};function J(a){if(a==null)return"—";const t=Number(a);return Number.isNaN(t)?String(a):Ra[t]||`API ${t}`}function Ea(a){return Ia[a]||{label:a,detail:"Tercatat sebagai Anti-Feature pada indeks F-Droid / IzzyOnDroid."}}let X=W.map(a=>({...a,curated:!0})),ra=[],B={syncedAt:L,curatedCount:W.length,wideCount:0,totalCount:W.length,sources:["Kurasi Manual"]},V=null,ia=!1;function La(){return X}function fa(){return[...X,...ra]}function C(a){return X.find(t=>t.slug===a)||ra.find(t=>t.slug===a)||null}function ya(){return B}function Z(){return(B==null?void 0:B.syncedAt)||L}function va(){return ia}function Ka(a){!a||typeof a!="object"||(X=W.map(t=>{const n=a[t.slug];if(!n)return{...t,curated:!0};const r=t.status==="arsip";return{...t,curated:!0,iconUrl:n.localIconPath||t.iconUrl,fallbackIconUrl:t.iconUrl,latestVersion:r?t.latestVersion:n.latestVersion||t.latestVersion,latestReleaseDate:r?t.latestReleaseDate:n.latestReleaseDate||t.latestReleaseDate,apkSizeMb:r?t.apkSizeMb:n.apkSizeMb||t.apkSizeMb,apkDownloadUrl:r?t.apkDownloadUrl:n.apkDownloadUrl||t.apkDownloadUrl,apkSha256:n.apkSha256||t.apkSha256||null,minSdk:n.minSdk??t.minSdk??null,targetSdk:n.targetSdk??t.targetSdk??null,antiFeatures:Array.isArray(n.antiFeatures)?n.antiFeatures:t.antiFeatures||[],fdroidUrl:n.fdroidUrl||t.fdroidUrl||null,izzyUrl:n.izzyUrl||t.izzyUrl||null}}))}async function aa(a){const t=await fetch(a);if(!t.ok)throw new Error(`HTTP ${t.status}`);return t.json()}function Ba(a){return V||(typeof fetch!="function"?Promise.resolve():(V=(async()=>{try{const[t,n]=await Promise.allSettled([aa("./data/sync-meta.json"),aa("./data/curated-live.json")]);t.status==="fulfilled"&&t.value&&(B=t.value),n.status==="fulfilled"&&n.value&&Ka(n.value),typeof a=="function"&&a("curated");const r=await aa("./data/wide-index.json");Array.isArray(r)&&(ra=r.map(e=>({...e,curated:!1})),ia=!0,typeof a=="function"&&a("wide"))}catch{ia=!0}})(),V))}function i(a){return String(a??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function q(a){return typeof navigator<"u"&&navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(a).then(()=>!0).catch(()=>ua(a)):Promise.resolve(ua(a))}function ua(a){try{const t=document.createElement("textarea");t.value=a,t.setAttribute("readonly",""),t.style.position="fixed",t.style.left="-9999px",document.body.appendChild(t),t.select();const n=document.execCommand("copy");return document.body.removeChild(t),n}catch{return!1}}function ca(a,t){const n=new Blob([t],{type:"application/json;charset=utf-8"}),r=URL.createObjectURL(n),e=document.createElement("a");e.href=r,e.download=a,document.body.appendChild(e),e.click(),document.body.removeChild(e),setTimeout(()=>URL.revokeObjectURL(r),1e3)}function Ga(a){const t=String(a||"").trim();if(!t)return{valid:!1,repo:null,error:"Masukkan URL atau slug repository GitHub."};let n=t.replace(/\.git$/i,"").replace(/\/+$/,"");const r=/^(?:https?:\/\/)?(?:www\.)?github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)(?:\/.*)?$/i.exec(n);if(r)return{valid:!0,owner:r[1],name:r[2],repo:`${r[1]}/${r[2]}`};const e=/^([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)$/.exec(n);return e?{valid:!0,owner:e[1],name:e[2],repo:`${e[1]}/${e[2]}`}:{valid:!1,repo:null,error:"Format harus berupa tautan github.com/pemilik/repo atau slug pemilik/repo."}}const pa={"futo-org/grayjay-android":{full_name:"futo-org/grayjay-android",description:"Grayjay Android app - Multi-platform video streaming player without lock-in",language:"Kotlin",topics:["android","android-app","foss","video-player","kotlin"],archived:!1,private:!1,stargazers_count:6850,open_issues_count:148,pushed_at:"2026-12-04T10:15:00Z",license:{spdx_id:"Source-First"},_release:{tag_name:"v274",published_at:"2026-11-28T16:30:00Z",assets:[{name:"app-universal-release.apk",size:465e5,browser_download_url:"https://github.com/futo-org/grayjay-android/releases/latest"}]}},"square/retrofit":{full_name:"square/retrofit",description:"A type-safe HTTP client for Android and the JVM library SDK",language:"Java",topics:["android","http-client","library","java","sdk"],archived:!1,private:!1,stargazers_count:43200,open_issues_count:120,pushed_at:"2026-11-12T08:00:00Z",license:{spdx_id:"Apache-2.0"},_release:null},"TeamNewPipe/NewPipe":{full_name:"TeamNewPipe/NewPipe",description:"A libre lightweight streaming front-end for Android.",language:"Java",topics:["android","youtube","foss","streaming","apk"],archived:!1,private:!1,stargazers_count:33400,open_issues_count:612,pushed_at:"2026-12-06T12:00:00Z",license:{spdx_id:"GPL-3.0"},_release:{tag_name:"v0.27.8",published_at:"2026-11-29T14:20:00Z",assets:[{name:"NewPipe_v0.27.8.apk",size:11953766,browser_download_url:"https://github.com/TeamNewPipe/NewPipe/releases/tag/v0.27.8"}]}}};async function Sa(a,{fetchFn:t=typeof fetch=="function"?fetch:null}={}){if(!t)throw new Error("Fetch API tidak tersedia di lingkungan ini.");const n={Accept:"application/vnd.github+json"},r=await t(`https://api.github.com/repos/${a}`,{headers:n});if(r.status===404)return{notFound:!0};if(r.status===403||r.status===429)throw new Error("RATE_LIMIT");if(!r.ok)throw new Error(`HTTP_${r.status}`);const e=await r.json();let o=null;try{const l=await t(`https://api.github.com/repos/${a}/releases/latest`,{headers:n});l.ok&&(o=await l.json())}catch{o=null}return wa(e,o,"live")}function wa(a,t,n){var o;const e=(Array.isArray(t==null?void 0:t.assets)?t.assets:[]).find(l=>String(l.name||"").toLowerCase().endsWith(".apk"))||null;return{sourceMode:n,repo:a.full_name,description:a.description||"",language:a.language||"",topics:Array.isArray(a.topics)?a.topics:[],archived:!!a.archived,isPrivate:!!a.private,stars:a.stargazers_count??0,openIssues:a.open_issues_count??0,pushedAt:a.pushed_at?a.pushed_at.slice(0,10):null,license:(o=a.license)!=null&&o.spdx_id&&a.license.spdx_id!=="NOASSERTION"?a.license.spdx_id:"Lainnya",latestRelease:t?{tag:t.tag_name||"",publishedAt:t.published_at?t.published_at.slice(0,10):null,apkAsset:e?{name:e.name,sizeMb:Number((e.size/(1024*1024)).toFixed(1)),downloadUrl:e.browser_download_url}:null}:null}}const Ta=["library","sdk","gradle-plugin","framework","awesome-list","awesome-","boilerplate","template","sample","wrapper","http-client","ui-components"],Oa=new Set(["Kotlin","Java","Dart","C++","C","Rust"]);async function Ha(a,t=[],{fetchFn:n=typeof fetch=="function"?fetch:null}={}){var D,m;const r=Ga(a);if(!r.valid)return{ok:!1,repo:null,metadata:null,checks:[{id:"format",label:"1. Format URL & Akses Repository Publik",status:"fail",detail:r.error}]};const e=r.repo.toLowerCase(),o=t.find(d=>d.repo.toLowerCase()===e);let l=null,u=null;try{const d=await Sa(r.repo,{fetchFn:n});if(d!=null&&d.notFound)return{ok:!1,repo:r.repo,metadata:null,checks:[{id:"public",label:"1. Repository Publik GitHub Ditemukan",status:"fail",detail:`Repository ${r.repo} tidak ditemukan atau bersifat privat (HTTP 404).`}]};l=d}catch(d){const S=Object.keys(pa).find($=>$.toLowerCase()===e);if(S){const $=pa[S];l=wa($,$._release,"simulasi"),u="API GitHub tidak dapat dijangkau/terkena batas kuota; menampilkan metadata simulasi uji coba."}else if(o)l={sourceMode:"katalog-lokal",repo:o.repo,description:o.tagline,language:"Kotlin",topics:["android","foss"],archived:o.status==="arsip",isPrivate:!1,stars:o.stars,openIssues:((D=o.issueHealth)==null?void 0:D.open)||0,pushedAt:o.lastCommitDate,license:o.license,latestRelease:{tag:o.latestVersion,publishedAt:o.latestReleaseDate,apkAsset:o.apkDirect?{name:`${o.slug}.apk`,sizeMb:o.apkSizeMb}:null}};else return{ok:!1,repo:r.repo,metadata:null,checks:[{id:"public",label:"1. Koneksi Verifikasi GitHub API",status:"warn",detail:d.message==="RATE_LIMIT"?"Batas akses GitHub API publik sementara penuh. Coba beberapa saat lagi atau gunakan tombol contoh pratinjau.":"Gagal menghubungi api.github.com (periksa koneksi atau gunakan tombol contoh pratinjau)."}]}}const h=[l.repo,l.description,...l.topics||[]].join(" ").toLowerCase(),k=Ta.some(d=>h.includes(d)),v=!!((m=l.latestRelease)!=null&&m.apkAsset),A=v||(l.topics||[]).some(d=>d.toLowerCase().includes("android")||d.toLowerCase().includes("apk"))||h.includes("android")||Oa.has(l.language),z=[{id:"public",label:"1. Repository Publik & Tidak Diarsipkan",status:l.archived?"warn":"pass",detail:l.archived?`Repository ${l.repo} berstatus diarsipkan di GitHub.${u?` (${u})`:""}`:`Terverifikasi publik (${l.repo}, lisensi ${l.license}).${u?` (${u})`:""}`},{id:"duplicate",label:"2. Belum Terdaftar di Katalog (Anti-Duplikat)",status:o?"fail":"pass",detail:o?`Sudah terdaftar sebagai "${o.name}" di katalog FOSS Tracker.`:"Belum ada di direktori—siap ditinjau sebagai entri baru."},{id:"not-library",label:"3. Aplikasi Pengguna Akhir (Bukan Library / SDK / Daftar Tautan)",status:k?"fail":"pass",detail:k?"Terindikasi sebagai library pengembang, SDK, atau template—bukan aplikasi Android siap pakai untuk pengguna akhir.":"Tidak ditemukan indikator library/SDK pada deskripsi maupun topik repository."},{id:"android-signal",label:"4. Indikasi Proyek Android",status:A?"pass":"fail",detail:A?`Terdeteksi sinyal proyek Android (${l.language||"multi-bahasa"}${v?" + aset .apk":""}).`:"Tidak ditemukan topik Android, bahasa proyek seluler, maupun berkas APK."},{id:"apk-release",label:"5. Ketersediaan Aset Rilis .apk Resmi",status:v?"pass":"warn",detail:v?`Ditemukan berkas ${l.latestRelease.apkAsset.name} (${l.latestRelease.apkAsset.sizeMb} MB) pada rilis ${l.latestRelease.tag}.`:"Belum ada file .apk langsung di GitHub Releases terbaru (perlu pengecekan kanal F-Droid/IzzyOnDroid)."}];return{ok:!z.some(d=>d.status==="fail"),repo:l.repo,metadata:l,checks:z}}const Na=["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];function G(a){if(!a)return"—";const t=/^(\d{4})-(\d{2})-(\d{2})/.exec(a);if(!t)return a;const n=t[1],r=Number(t[2])-1,e=Number(t[3]),o=Na[r]||t[2];return`${e} ${o} ${n}`}function I(a,t=L){if(!a)return 9999;const n=Date.parse(a.slice(0,10)+"T00:00:00Z"),r=Date.parse(t.slice(0,10)+"T00:00:00Z");return Number.isNaN(n)||Number.isNaN(r)?9999:Math.max(0,Math.round((r-n)/864e5))}function T(a,t=L){if(!a)return"Tidak diketahui";const n=I(a,t);return n===0?"Hari ini":n===1?"Kemarin":n<7?`${n} hari lalu`:n<30?`${Math.floor(n/7)} minggu lalu`:n<365?`${Math.max(1,Math.floor(n/30))} bulan lalu`:`${Math.floor(n/365)} tahun lalu`}function H(a){switch(a){case"aktif":return{id:"aktif",label:"Aktif Dirawat",shortLabel:"Aktif",tone:"active",criterion:"Rilis atau pembaruan kode dalam 90 hari terakhir dengan kanal distribusi resmi."};case"jarang":return{id:"jarang",label:"Jarang Diperbarui",shortLabel:"Jarang",tone:"slow",criterion:"Pembaruan terakhir lebih dari 6 bulan lalu; proyek stabil atau minim pengembang."};case"arsip":default:return{id:"arsip",label:"Tidak Aktif / Diarsipkan",shortLabel:"Diarsipkan",tone:"archived",criterion:"Pengembangan berhenti atau repository diarsipkan. Pertimbangkan aplikasi penerus."}}}function Ma(a,t=L){var u;let n=0;a.status==="aktif"?n+=40:a.status==="jarang"?n+=20:n+=4;const r=I(a.latestReleaseDate,t);r<=30?n+=25:r<=90?n+=20:r<=180?n+=13:r<=365&&(n+=6),a.apkDirect?n+=14:(a.fdroidUrl||a.izzyUrl)&&(n+=10),(a.fdroidUrl||a.izzyUrl)&&(n+=6);const e=a.docsChecklist||{},o=["readme","licenseFile","changelog","reproducible"].filter(h=>e[h]).length;n+=Math.round(o/4*8);const l=(u=a.issueHealth)==null?void 0:u.medianResponseDays;return typeof l=="number"&&(l<=4?n+=7:l<=10?n+=4:n+=2),Math.min(100,Math.max(0,n))}function _a(a){if(!a&&a!==0)return"—";if(a>=1e3){const t=a/1e3;return`${t>=10?Math.round(t):t.toFixed(1).replace(/\.0$/,"")}k`}return String(a)}function Y(a){return`https://github.com/${a}`}function K(a){return typeof a=="string"?a.startsWith("http")?a:Y(a):a?a.sourceUrl?a.sourceUrl:Y(a.repo):"https://github.com"}function ea(a){return typeof a=="string"?`https://github.com/${a}/releases`:a?a.sourceUrl&&!a.sourceUrl.includes("github.com")?a.fdroidUrl||a.izzyUrl||a.sourceUrl:`https://github.com/${a.repo}/releases`:"https://github.com"}function Va(a){return`obtainium://add/${K(a)}`}function Pa(a){const t=K(a),[n="",r=a.slug]=String(a.repo||"").split("/");return{id:a.packageId||`foss.tracker.${a.slug.replace(/[^a-z0-9]/gi,".")}`,url:t,author:n||r,name:a.name,preferredApkIndex:0,additionalSettings:JSON.stringify({includePrereleases:!1,fallbackToOlderReleases:!0,apkFilterRegEx:"",invertAPKFilter:!1,trackOnly:!a.apkDirect,versionExtractionRegEx:"",matchGroupToUse:"",versionDetection:!0,releaseDateAsVersion:!1,useVersionCodeAsOSVersion:!1,apkUrlRegEx:"",autoApkFilterByArch:!0,appName:a.name,exemptFromBackgroundUpdates:!1,skipUpdateNotifications:!1,about:a.tagline}),overrideSource:null}}function qa(a){return JSON.stringify(Pa(a),null,2)}function ma(a){const t={apps:a.map(n=>Pa(n))};return JSON.stringify(t,null,2)}function Wa(a,t="Daftar Aplikasi FOSS Tracker"){const n=[`# ${t}`,""];for(const r of a){const e=(r.alternatives||[]).slice(0,2).join(", "),o=e?` *(Alternatif: ${e})*`:"";n.push(`- **${r.name}** (\`${r.latestVersion}\`, ~${r.apkSizeMb} MB, ${r.license}) — ${r.tagline}${o}  
  Sumber: ${K(r)}`)}return n.push(""),n.push("_Diekspor dari FOSS Tracker_"),n.join(`
`)}function Ja(a){return a.map(t=>K(t)).join(`
`)}const F={saved:"foss_tracker_saved",theme:"foss_tracker_theme",submissions:"foss_tracker_submissions",reports:"foss_tracker_reports",liveCache:"foss_tracker_live_cache"};function N(a,t){try{if(typeof localStorage>"u")return t;const n=localStorage.getItem(a);return n?JSON.parse(n):t}catch{return t}}function Q(a,t){try{if(typeof localStorage>"u")return;localStorage.setItem(a,JSON.stringify(t))}catch{}}function sa(){const a=N(F.saved,[]);return Array.isArray(a)?a:[]}function oa(a){const t=Array.from(new Set(a.filter(Boolean)));return Q(F.saved,t),t}function ga(a){const t=sa(),n=t.includes(a),r=n?t.filter(e=>e!==a):[...t,a];return{saved:!n,slugs:oa(r)}}function Ya(a){const t=sa();return oa([...t,...a])}function Xa(){try{if(typeof document<"u"){const a=document.documentElement.getAttribute("data-theme");if(a==="dark"||a==="light")return a}if(typeof localStorage<"u"){const a=localStorage.getItem(F.theme);if(a==="dark"||a==="light")return a}}catch{}return"light"}function Aa(a){const t=a==="dark"?"dark":"light";try{typeof document<"u"&&document.documentElement.setAttribute("data-theme",t),typeof localStorage<"u"&&localStorage.setItem(F.theme,t)}catch{}return t}function xa(){const a=N(F.submissions,[]);return Array.isArray(a)?a:[]}function Za(a){const t=xa(),n={id:`sub-${Date.now()}`,createdAt:new Date().toISOString().slice(0,10),...a},r=[n,...t];return Q(F.submissions,r),n}function Da(){const a=N(F.reports,[]);return Array.isArray(a)?a:[]}function Qa(a){const t=Da(),n={id:`rep-${Date.now()}`,createdAt:new Date().toISOString().slice(0,10),...a},r=[n,...t];return Q(F.reports,r),n}function ae(a){return N(F.liveCache,{})[a]||null}function ee(a,t){const n=N(F.liveCache,{});return n[a]={...t,cachedAt:new Date().toISOString()},Q(F.liveCache,n),n[a]}function p(a,t=16,n=""){const r=n?` class="${n}"`:"";return`<svg ${`width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${r}`}>${{search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',filter:'<path d="M3 6h18"/><path d="M7 12h10"/><path d="M10 18h4"/>',copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',check:'<path d="M20 6 9 17l-5-5"/>',external:'<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',bookmark:'<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',bookmarkFilled:'<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" fill="currentColor"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',list:'<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',alert:'<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',close:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',arrowRight:'<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',arrowLeft:'<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'}[a]||""}</svg>`}function te(){return`
    <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="1.5" y="1.5" width="25" height="25" rx="5" fill="var(--accent)" stroke="var(--border-strong)" stroke-width="1.2"/>
      <path d="M8.5 8.5H19.5M8.5 14H16.5M8.5 8.5V19.5" stroke="var(--accent-ink-on)" stroke-width="2.2" stroke-linecap="square"/>
      <circle cx="19" cy="19" r="2.3" fill="var(--accent-ink-on)"/>
    </svg>
  `}function ne({routeName:a,savedCount:t,theme:n}){const r=n==="dark",e=o=>a===o?'aria-current="page"':"";return`
    <a class="skip-link" href="#main-content">Lewati ke konten utama</a>
    <header class="masthead">
      <div class="container masthead-inner">
        <a href="#/" class="brand-mark" id="brand-home-link">
          ${te()}
          <span class="brand-title">FOSS Tracker</span>
          <span class="brand-sub">Direktori Android Open-Source</span>
        </a>

        <nav class="nav-links" aria-label="Navigasi Utama">
          <a href="#/" class="nav-link" id="nav-directory" ${e("directory")}>Direktori</a>
          <a href="#/koleksi" class="nav-link" id="nav-collections" ${e("collections")}>Koleksi Kurasi</a>
          <a href="#/ajukan" class="nav-link" id="nav-submit" ${e("submit")}>Ajukan Repo</a>
        </nav>

        <div class="masthead-actions">
          <button
            type="button"
            class="btn btn-sm"
            id="open-saved-drawer-btn"
            aria-label="Buka Daftar Pilihan (${t} aplikasi tersimpan)"
          >
            ${p("bookmark",15)}
            <span>Daftar Pilihan</span>
            <span class="count-tag" id="saved-count-badge">${t}</span>
          </button>

          <button
            type="button"
            class="btn btn-sm btn-icon"
            id="theme-toggle-btn"
            aria-label="${r?"Aktifkan mode terang":"Aktifkan mode gelap"}"
            title="${r?"Ubah ke Terang":"Ubah ke Gelap"}"
          >
            ${p(r?"sun":"moon",16)}
          </button>
        </div>
      </div>
    </header>
  `}const ie={newpipe:{bg:"#F4E4E2",fg:"#A33327",shape:'<polygon points="10,8 21,14 10,20" fill="currentColor"/><circle cx="14" cy="14" r="10.5" fill="none" stroke="currentColor" stroke-width="1.6"/>'},seal:{bg:"#E3ECEF",fg:"#1D546B",shape:'<path d="M14 5v11M9 12l5 5 5-5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="6" y="19" width="16" height="3" rx="1.5" fill="currentColor"/>'},obtainium:{bg:"#E2EFE7",fg:"#1B5E3F",shape:'<rect x="6" y="6" width="16" height="16" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14 10v8M10.5 14.5 14 18l3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'},localsend:{bg:"#E1ECEB",fg:"#155C55",shape:'<circle cx="14" cy="14" r="3" fill="currentColor"/><circle cx="14" cy="14" r="7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2"/><path d="M14 4v3M14 21v3M4 14h3M21 14h3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'},"aegis-authenticator":{bg:"#E4ECE6",fg:"#1E5638",shape:'<path d="M14 4l8 3.2v5.8c0 5-3.4 9.2-8 11-4.6-1.8-8-6-8-11V7.2L14 4z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="14" cy="13" r="2.2" fill="currentColor"/><path d="M14 15.2v3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'},"fossify-gallery":{bg:"#F4EAE0",fg:"#8F4D13",shape:'<rect x="5" y="6" width="18" height="16" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="10.5" cy="11.5" r="1.8" fill="currentColor"/><path d="M6.5 20l5-5.5 3.5 3.5 3-3 3.5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'},"fossify-file-manager":{bg:"#F5ECE0",fg:"#8A5214",shape:'<path d="M4.5 8.5a2 2 0 0 1 2-2H11l2 2.2h8.5a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2V8.5z" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M8.5 14.5h11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'},"oss-document-scanner":{bg:"#EAE8E1",fg:"#3E3A32",shape:'<rect x="7" y="4.5" width="14" height="19" rx="2" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M4.5 14h19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M10 9.5h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>'},"image-toolbox":{bg:"#E3EAF4",fg:"#234978",shape:'<rect x="5" y="5" width="8" height="8" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="15" y="15" width="8" height="8" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M15 7h5v5M13 21H8v-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'},"breezy-weather":{bg:"#F7ECD9",fg:"#965A12",shape:'<circle cx="11.5" cy="11.5" r="4" fill="currentColor"/><path d="M10 19.5h9a3.2 3.2 0 0 0 .4-6.35A4.6 4.6 0 0 0 10.5 12" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>'},"organic-maps":{bg:"#E3EFE4",fg:"#205D31",shape:'<path d="M14 23s6.5-5.8 6.5-11.2a6.5 6.5 0 1 0-13 0C7.5 17.2 14 23 14 23z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="14" cy="11.5" r="2.2" fill="currentColor"/>'},antennapod:{bg:"#E4EAF2",fg:"#244A73",shape:'<circle cx="14" cy="14" r="2.5" fill="currentColor"/><path d="M9.5 18.5a6.5 6.5 0 1 1 9 0M6.5 21.2a10.5 10.5 0 1 1 15 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'},auxio:{bg:"#EAE6DF",fg:"#4B3E2F",shape:'<path d="M11 19V7.5l10-2V17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8.5" cy="19" r="2.5" fill="currentColor"/><circle cx="18.5" cy="17" r="2.5" fill="currentColor"/>'},cromite:{bg:"#E2E9F2",fg:"#224973",shape:'<circle cx="14" cy="14" r="9" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="14" cy="14" r="3.5" fill="currentColor"/><path d="M14 5v5.5M6.2 18.5l4.8-2.8M21.8 18.5L17 15.7" stroke="currentColor" stroke-width="1.6"/>'},rethinkdns:{bg:"#E3ECEA",fg:"#1D554E",shape:'<rect x="5" y="5" width="18" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M9 11h10M9 15h6M9 19h8" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>'},"syncthing-fork":{bg:"#E2ECF5",fg:"#1F4E7A",shape:'<circle cx="8" cy="14" r="2.5" fill="currentColor"/><circle cx="19" cy="8.5" r="2.5" fill="currentColor"/><circle cx="19" cy="19.5" r="2.5" fill="currentColor"/><path d="M10.2 12.8 16.8 9.6M10.2 15.2 16.8 18.4" stroke="currentColor" stroke-width="1.8"/>'},"thunderbird-android":{bg:"#E1EAF4",fg:"#1D4978",shape:'<rect x="4.5" y="7" width="19" height="14" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M5.5 8.5 14 15l8.5-6.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>'},markor:{bg:"#EFECE3",fg:"#3F3B33",shape:'<rect x="6" y="5" width="16" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M9.5 10h9M9.5 14h9M9.5 18h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'},saber:{bg:"#EAE6DF",fg:"#4A3F32",shape:'<path d="M18.5 5.5 22.5 9.5 10.5 21.5H6.5v-4L18.5 5.5z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M16 8l4 4" stroke="currentColor" stroke-width="1.7"/>'},ankidroid:{bg:"#E3ECF5",fg:"#23517C",shape:'<rect x="5" y="7" width="14" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9 4.5h11a2 2 0 0 1 2 2V20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M12 11l1 2.5 2.5.3-1.9 1.7.5 2.5-2.1-1.3-2.1 1.3.5-2.5-1.9-1.7 2.5-.3z" fill="currentColor"/>'},heliboard:{bg:"#E5EDE7",fg:"#1D593C",shape:'<rect x="4" y="7.5" width="20" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M7.5 11.5h2M11.5 11.5h2M15.5 11.5h2M19.5 11.5h1M9 16.5h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'},kvaesitso:{bg:"#EAE7E0",fg:"#35322C",shape:'<circle cx="12.5" cy="12.5" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M17 17l5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'},netguard:{bg:"#F4EAE0",fg:"#8B5013",shape:'<path d="M14 4.5l7.5 3v5.5c0 4.8-3.2 8.8-7.5 10.5-4.3-1.7-7.5-5.7-7.5-10.5V7.5l7.5-3z" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M10.5 10.5l7 7M17.5 10.5l-7 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'},"vinyl-music-player":{bg:"#F3ECE2",fg:"#784A1A",shape:'<circle cx="14" cy="14" r="9" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="14" cy="14" r="2.5" fill="currentColor"/><circle cx="14" cy="14" r="5.5" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3"/>'},openboard:{bg:"#F3E3E1",fg:"#8F3126",shape:'<rect x="4" y="7.5" width="20" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-dasharray="3 2"/><path d="M9 16.5h10M10 11.5h8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'},bromite:{bg:"#F3E3E1",fg:"#8F3126",shape:'<circle cx="14" cy="14" r="9" fill="none" stroke="currentColor" stroke-width="1.9" stroke-dasharray="4 2"/><path d="M10 10l8 8M18 10l-8 8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'},"syncthing-official":{bg:"#F3E3E1",fg:"#8F3126",shape:'<circle cx="8" cy="14" r="2.2" fill="currentColor"/><circle cx="19" cy="8.5" r="2.2" fill="currentColor"/><circle cx="19" cy="19.5" r="2.2" fill="currentColor"/><path d="M10 13l7-3.5M10 15l7 3.5" stroke="currentColor" stroke-width="1.6" stroke-dasharray="2 2"/>'}};function _(a,t,n=!1,r=null){const e=typeof a=="object"&&a!==null,o=e?a.slug:a,l=e?a.name:t,u=e?!!t:n,h=e?a.iconUrl:r,k=ie[o]||{bg:"#EAE6DC",fg:"#171614",shape:`<text x="14" y="18" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700" fill="currentColor">${i(String(l||"?").slice(0,2).toUpperCase())}</text>`};return`
    <div class="${u?"app-emblem app-emblem-lg":"app-emblem"}" style="background:${k.bg};color:${k.fg};" aria-hidden="true">
      <svg viewBox="0 0 28 28" width="100%" height="100%">
        ${k.shape}
      </svg>
      ${h?`<img class="app-emblem-img" src="${i(h)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()" />`:""}
    </div>
  `}function re(a,t){const n=a.reduce((e,o)=>e+(Number(o.apkSizeMb)||0),0),r=a.filter(e=>e.status==="aktif").length;return`
    <div
      class="drawer-backdrop"
      id="saved-drawer-backdrop"
      ${t?"":"hidden"}
    >
      <aside
        class="saved-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="saved-drawer-title"
      >
        <div class="drawer-head">
          <div>
            <h2 id="saved-drawer-title" class="panel-title" style="margin:0;">Daftar Pilihan</h2>
            <div class="mono" style="font-size:12px;color:var(--ink-muted);margin-top:2px;">
              ${a.length} aplikasi · ~${n.toFixed(1)} MB · ${r} aktif
            </div>
          </div>
          <button type="button" class="btn btn-icon btn-quiet" id="close-saved-drawer-btn" aria-label="Tutup Daftar Pilihan">
            ${p("close",18)}
          </button>
        </div>

        <div class="drawer-body">
          ${a.length===0?`
                <div class="empty-state" style="margin-top:0;">
                  <p style="margin:0 0 8px;font-weight:600;">Belum ada aplikasi disimpan.</p>
                  <p style="margin:0 0 14px;font-size:13.5px;color:var(--ink-secondary);">
                    Simpan aplikasi dari direktori atau koleksi kurasi untuk diekspor ke Obtainium atau dibagikan sebagai daftar Markdown.
                  </p>
                  <a href="#/koleksi" class="btn btn-sm" id="drawer-browse-collections">Jelajahi Koleksi Kurasi</a>
                </div>
              `:`
                <div>
                  ${a.map(e=>{const o=H(e.status);return`
                        <div class="saved-item">
                          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                            ${_(e)}
                            <div style="min-width:0;">
                              <a href="#/app/${i(e.slug)}" class="app-name-link" style="font-size:14.5px;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                                ${i(e.name)}
                              </a>
                              <div class="mono" style="font-size:11.5px;color:var(--ink-muted);">
                                ${i(e.latestVersion)} · ${e.apkSizeMb} MB · <span style="color:var(--status-${o.tone}-fg);">${i(o.shortLabel)}</span>
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            class="btn btn-sm btn-quiet"
                            data-remove-saved="${i(e.slug)}"
                            aria-label="Hapus ${i(e.name)} dari daftar pilihan"
                          >
                            ${p("trash",14)}
                          </button>
                        </div>
                      `}).join("")}
                </div>
              `}
        </div>

        ${a.length>0?`
              <div class="drawer-foot">
                <button type="button" class="btn btn-primary" id="drawer-download-obtainium-btn" style="width:100%;">
                  ${p("download",15)}
                  <span>Unduh Obtainium JSON (${a.length})</span>
                </button>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                  <button type="button" class="btn btn-sm" id="drawer-copy-markdown-btn">
                    ${p("copy",14)}
                    <span>Salin Markdown</span>
                  </button>
                  <button type="button" class="btn btn-sm" id="drawer-copy-urls-btn">
                    ${p("copy",14)}
                    <span>Salin URL Repo</span>
                  </button>
                </div>
                <button type="button" class="btn btn-sm btn-quiet" id="drawer-clear-all-btn" style="color:var(--status-archived-fg);">
                  Kosongkan Daftar Pilihan
                </button>
              </div>
            `:""}
      </aside>
    </div>
  `}let ta=null;function U(a){const t=document.getElementById("app-toast");if(!t)return;const n=document.getElementById("app-toast-text");n&&(n.textContent=a),t.hidden=!1,ta&&clearTimeout(ta),ta=setTimeout(()=>{t.hidden=!0},2800)}function se(){return`
    <div id="app-toast" class="toast" role="status" aria-live="polite" hidden>
      <span id="app-toast-text"></span>
    </div>
  `}const ka=/^(pengganti|alternatif|mirip|seperti|app|aplikasi|untuk|yang|pengganti dari|alternatif dari)\s+/i,oe=new Map(O.map(a=>[a.id,a.label])),za=new Set(ba);function le(a){let t=String(a||"").trim().toLowerCase();for(;ka.test(t);)t=t.replace(ka,"").trim();return t}function ha(a){if(!a)return 0;const t=/([+-]?\d+)%/.exec(a);return t?Number(t[1]):a.toLowerCase().includes("stabil")?1:-10}function de(a,t){if(!t||t==="all")return!0;const n=String(a||"").replace(/-(only|or-later)$/i,"");return t==="Lainnya"?!za.has(n):n===t}function ue(a,t,n){var x,D;if(!n&&!String(t||"").trim())return{matched:!0,score:0,matchReason:null};const r=String(t||"").trim().toLowerCase(),e=n||r,o=e.split(/\s+/).filter(Boolean),l=a.curated?25:0;for(const m of a.alternatives||[]){const d=m.toLowerCase();if(d===e||d.includes(e)||e.includes(d))return{matched:!0,score:120+l,matchReason:{type:"alternative",label:`Alternatif ${m}`}}}const u=String(a.name||"").toLowerCase(),h=String(a.repo||"").toLowerCase(),k=String(a.packageId||"").toLowerCase();if(u===e)return{matched:!0,score:140+l,matchReason:{type:"name",label:"Nama aplikasi cocok"}};if(u.includes(e)||h.includes(e)||k&&k.includes(e))return{matched:!0,score:110+l,matchReason:{type:"name",label:"Nama / paket cocok"}};for(const m of a.keywords||[]){const d=m.toLowerCase();if(d===e||d.includes(e)||e.includes(d))return{matched:!0,score:95+l,matchReason:{type:"keyword",label:`Cocok: "${m}"`}}}const v=oe.get(a.category)||"",A=[a.name,a.repo,a.packageId||"",a.tagline,a.description||"",v,((x=a.summary10s)==null?void 0:x.fungsi)||"",((D=a.summary10s)==null?void 0:D.cocokUntuk)||"",...a.alternatives||[],...a.keywords||[],...a.features||[]].join(" ").toLowerCase();if(o.length>0&&o.every(m=>A.includes(m))){const m=(a.alternatives||[]).find(S=>o.some($=>S.toLowerCase().includes($)));if(m)return{matched:!0,score:85+l,matchReason:{type:"alternative",label:`Alternatif ${m}`}};const d=(a.keywords||[]).find(S=>o.some($=>S.toLowerCase().includes($)));return{matched:!0,score:70+l,matchReason:d?{type:"keyword",label:`Fungsi: ${d}`}:{type:"keyword",label:"Sesuai deskripsi"}}}return{matched:!1,score:0,matchReason:null}}function $a(a,t={}){return String(t.query||"").trim().length>0||t.scope==="all"?a:a.filter(r=>r.curated!==!1)}function ce(a,t={},n=L){const{query:r="",status:e="all",channels:o=[],category:l="all",license:u="all",sizeBucket:h="all",cleanPrivacyOnly:k=!1,sort:v="health"}=t,A=$a(a,t),z=le(r),x=[];for(const m of A){if(e&&e!=="all"&&m.status!==e||l&&l!=="all"&&m.category!==l||!de(m.license,u)||k&&Array.isArray(m.antiFeatures)&&m.antiFeatures.length>0)continue;if(Array.isArray(o)&&o.length>0){const S=o.includes("apkDirect"),$=o.includes("fdroid"),j=o.includes("izzy");if(S&&!m.apkDirect||$&&!m.fdroidUrl||j&&!m.izzyUrl)continue}if(h&&h!=="all"&&(h==="lt10"&&!(m.apkSizeMb<10)||h==="10to30"&&!(m.apkSizeMb>=10&&m.apkSizeMb<=30)||h==="gt30"&&!(m.apkSizeMb>30)))continue;const d=ue(m,r,z);d.matched&&x.push({...m,_searchScore:d.score,matchReason:d.matchReason,healthScore:Ma(m,n)})}const D={aktif:0,jarang:1,arsip:2};return x.sort((m,d)=>{if(z&&m._searchScore!==d._searchScore){const S=D[m.status]-D[d.status];return v==="health"&&S!==0?S:d._searchScore-m._searchScore}switch(v){case"newest":{const S=I(m.latestReleaseDate,n)-I(d.latestReleaseDate,n);return S!==0?S:d.healthScore-m.healthScore}case"smallest":return m.apkSizeMb!==d.apkSizeMb?m.apkSizeMb-d.apkSizeMb:D[m.status]-D[d.status];case"momentum":{const S=ha(d.recentMomentum)-ha(m.recentMomentum);return S!==0?S:d.healthScore-m.healthScore}case"name":return m.name.localeCompare(d.name,"id");case"health":default:{const S=D[m.status]-D[d.status];if(S!==0)return S;if(!!d.curated!=!!m.curated)return d.curated?1:-1;if(d.healthScore!==m.healthScore)return d.healthScore-m.healthScore;const $=I(m.latestReleaseDate,n)-I(d.latestReleaseDate,n);return $!==0?$:m.name.localeCompare(d.name,"id")}}}),x}function pe(a,t=1,n=24){const r=a.length,e=Math.max(1,Math.ceil(r/n)),o=Math.min(e,Math.max(1,Number(t)||1)),l=(o-1)*n,u=l+n;return{items:a.slice(l,u),page:o,pageSize:n,totalItems:r,totalPages:e}}function me(a){let t=0,n=0,r=0,e=0;for(const o of a)o.status==="aktif"?t+=1:o.status==="jarang"?n+=1:o.status==="arsip"&&(r+=1),o.apkDirect&&(e+=1);return{total:a.length,aktif:t,jarang:n,arsip:r,apkDirect:e}}function ge(a){const t={all:a.length,aktif:0,jarang:0,arsip:0},n={apkDirect:0,fdroid:0,izzy:0},r={all:a.length},e={all:a.length,Lainnya:0},o={all:a.length,lt10:0,"10to30":0,gt30:0};let l=0;for(const u of a){t[u.status]!==void 0&&(t[u.status]+=1),u.apkDirect&&(n.apkDirect+=1),u.fdroidUrl&&(n.fdroid+=1),u.izzyUrl&&(n.izzy+=1),r[u.category]=(r[u.category]||0)+1;const h=String(u.license||"").replace(/-(only|or-later)$/i,"");za.has(h)?e[h]=(e[h]||0)+1:e.Lainnya+=1,u.apkSizeMb<10?o.lt10+=1:u.apkSizeMb<=30?o["10to30"]+=1:o.gt30+=1,(!Array.isArray(u.antiFeatures)||u.antiFeatures.length===0)&&(l+=1)}return{status:t,channels:n,categories:r,licenses:e,sizes:o,cleanPrivacy:l}}const Ua=new Map(O.map(a=>[a.id,a.label])),ke=["pengganti YouTube","debloat hp","kompres pdf","password manager","catatan offline","kirim file","2fa","peta offline"];function he(a=[],t=!1){const n=a.slice(-6),r=Math.max(1,...n);return`
    <span class="sparkline" title="Aktivitas rilis & pembaruan 6 periode terakhir" aria-hidden="true">
      ${n.map(e=>{const o=Math.max(16,Math.round(e/r*100));return`<span class="spark-bar ${t||e===0?"is-muted":""}" style="height:${e===0?18:o}%;"></span>`}).join("")}
    </span>
  `}function Ca(a){const t=H(a);return`
    <span class="status-badge status-${t.tone}" title="${i(t.criterion)}">
      <span class="status-dot" aria-hidden="true"></span>
      <span>${i(t.shortLabel)}</span>
    </span>
  `}function Fa(a){const t=[];if(a.curated){const n=(a.alternatives||[]).slice(0,2);n.length>0&&t.push(`Pengganti ${n.join(", ")}`)}else a.minSdk&&t.push(`Min ${J(a.minSdk)}`);return t.push(a.apkDirect?"APK Langsung":"Via F-Droid"),a.fdroidUrl&&a.apkDirect&&t.push("F-Droid"),a.izzyUrl&&t.push("IzzyOnDroid"),t.push(a.license),Array.isArray(a.antiFeatures)&&a.antiFeatures.length>0&&t.push(`${a.antiFeatures.length} Anti-Feature`),t}function be(a,t,n,r){const e=t.has(a.slug),o=a.successorSlug?n.get(a.successorSlug):null,l=a.status==="arsip",u=Fa(a),h=Ua.get(a.category)||a.category,k=String(a.recentMomentum||"").replace(" / 90h","");return`
    <article class="ledger-row ${a.status==="arsip"?"is-archived":""}" data-app-slug="${i(a.slug)}">
      <div class="ledger-main">
        ${_(a)}
        <div style="min-width:0;flex:1;">
          <div class="ledger-title-line">
            <a href="#/app/${i(a.slug)}" class="app-name-link">${i(a.name)}</a>
            ${Ca(a.status)}
            ${a.curated&&a.matchReason?`<span class="tag tag-match">${i(a.matchReason.label)}</span>`:a.curated?"":'<span class="tag">Indeks Luas</span>'}
          </div>
          <p class="app-tagline">${i(a.tagline)}</p>
          <div class="ledger-meta-line">
            ${u.map(v=>`<span>${i(v)}</span>`).join('<span class="meta-sep" aria-hidden="true">·</span>')}
          </div>
          ${a.status==="arsip"&&o?`
                <div class="archived-inline-note">
                  Proyek diarsipkan · Penerus aktif:
                  <a href="#/app/${i(o.slug)}">${i(o.name)}</a>
                </div>
              `:""}
        </div>
      </div>

      <div class="ledger-release-col">
        <div class="mono ledger-primary-val">${i(a.latestVersion||"—")} · ${i(T(a.latestReleaseDate,r))}</div>
        <div class="ledger-secondary-val">${a.apkSizeMb?`${a.apkSizeMb} MB · `:""}${i(h)}</div>
      </div>

      <div class="ledger-rhythm-col">
        ${Array.isArray(a.activitySeries)&&a.activitySeries.length>0?`${he(a.activitySeries,l)}<span class="mono ledger-rhythm-val">${i(k)}</span>`:`<span class="mono ledger-rhythm-val" title="Target Android SDK">${a.targetSdk?`Target ${i(J(a.targetSdk))}`:"Terverifikasi"}</span>`}
      </div>

      <div class="ledger-actions">
        <button
          type="button"
          class="btn btn-sm btn-icon btn-quiet"
          data-copy-obtainium="${i(a.slug)}"
          aria-label="Salin URL ${i(a.name)} untuk Obtainium"
          title="Salin URL untuk Obtainium"
        >
          ${p("copy",14)}
        </button>
        <button
          type="button"
          class="btn btn-sm btn-icon ${e?"btn-primary":"btn-quiet"}"
          data-toggle-save="${i(a.slug)}"
          aria-label="${e?"Hapus dari Daftar Pilihan":"Simpan ke Daftar Pilihan"}"
          title="${e?"Tersimpan di Daftar Pilihan":"Simpan ke Daftar Pilihan"}"
        >
          ${p(e?"bookmarkFilled":"bookmark",14)}
        </button>
      </div>
    </article>
  `}function fe(a,t,n,r){const e=t.has(a.slug),o=a.successorSlug?n.get(a.successorSlug):null,l=Fa(a);return`
    <article class="catalog-card ${a.status==="arsip"?"is-archived":""}" data-app-slug="${i(a.slug)}">
      <div>
        <div class="catalog-card-head">
          ${_(a)}
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <a href="#/app/${i(a.slug)}" class="app-name-link">${i(a.name)}</a>
              ${Ca(a.status)}
            </div>
            <div class="repo-slug">${i(a.repo||a.packageId||"")}</div>
          </div>
        </div>
        <p class="app-tagline" style="margin-top:10px;">${i(a.tagline)}</p>
        ${a.matchReason?`<div style="margin-bottom:6px;"><span class="tag tag-match">${i(a.matchReason.label)}</span></div>`:""}
        <div class="ledger-meta-line">
          ${l.map(u=>`<span>${i(u)}</span>`).join('<span class="meta-sep" aria-hidden="true">·</span>')}
        </div>
        ${a.status==="arsip"&&o?`
              <div class="archived-inline-note">
                Diarsipkan · Penerus: <a href="#/app/${i(o.slug)}">${i(o.name)}</a>
              </div>
            `:""}
      </div>

      <div class="catalog-card-foot">
        <div class="mono" style="font-size:12px;color:var(--ink-secondary);">
          ${i(a.latestVersion||"—")} · ${i(T(a.latestReleaseDate,r))} · ${a.apkSizeMb} MB
        </div>
        <div style="display:flex;gap:6px;align-items:center;">
          <a href="#/app/${i(a.slug)}" class="btn btn-sm">Detail</a>
          <button
            type="button"
            class="btn btn-sm btn-icon ${e?"btn-primary":"btn-quiet"}"
            data-toggle-save="${i(a.slug)}"
            aria-label="${e?"Hapus dari Daftar Pilihan":"Simpan ke Daftar Pilihan"}"
          >
            ${p(e?"bookmarkFilled":"bookmark",14)}
          </button>
        </div>
      </div>
    </article>
  `}function ye(a){const t=[];if(a.query&&t.push({key:"query",label:`Cari: "${a.query}"`}),a.status!=="all"&&t.push({key:"status",label:`Status: ${H(a.status).shortLabel}`}),a.channels.includes("apkDirect")&&t.push({key:"channel:apkDirect",label:"APK Langsung"}),a.channels.includes("fdroid")&&t.push({key:"channel:fdroid",label:"F-Droid"}),a.channels.includes("izzy")&&t.push({key:"channel:izzy",label:"IzzyOnDroid"}),a.cleanPrivacyOnly&&t.push({key:"cleanPrivacyOnly",label:"Bebas Anti-Features"}),a.category!=="all"&&t.push({key:"category",label:Ua.get(a.category)||a.category}),a.sizeBucket!=="all"){const n={lt10:"< 10 MB","10to30":"10–30 MB",gt30:"> 30 MB"};t.push({key:"sizeBucket",label:n[a.sizeBucket]})}return a.license!=="all"&&t.push({key:"license",label:a.license}),t}function ve(a){return a.totalPages<=1?"":`
    <nav class="pagination-bar" aria-label="Navigasi halaman katalog">
      <button
        type="button"
        class="btn btn-sm"
        data-page-target="${a.page-1}"
        ${a.page<=1?"disabled":""}
      >
        ${p("arrowLeft",14)}
        <span>Sebelumnya</span>
      </button>
      <span class="mono pagination-info">
        Halaman <strong>${a.page}</strong> dari ${a.totalPages} · ${a.totalItems} aplikasi
      </span>
      <button
        type="button"
        class="btn btn-sm"
        data-page-target="${a.page+1}"
        ${a.page>=a.totalPages?"disabled":""}
      >
        <span>Berikutnya</span>
        ${p("arrowRight",14)}
      </button>
    </nav>
  `}function Se(a,t){const n=fa(),r=La(),e=ya(),o=Z(),l=new Map(n.map(d=>[d.slug,d])),u=me(n),h=$a(n,a),k=ge(h),v=ce(n,a,o),A=pe(v,a.page||1,24),z=new Set(t),x=ye(a),D=va(),m=String(a.query||"").trim().length>0;return`
    <div class="container page-main" id="main-content">
      <section class="command-strip" aria-labelledby="directory-heading">
        <div class="command-top">
          <div>
            <h1 id="directory-heading" class="page-title">Direktori Aplikasi Android Open-Source</h1>
            <p class="page-subtitle">
              Alternatif harian bebas iklan dengan pemantau kesehatan proyek dan rilis <code>.apk</code> resmi.
            </p>
          </div>
          <div class="colophon-inline mono" aria-label="Ringkasan status katalog">
            <span><strong>${u.total.toLocaleString("id-ID")}</strong> aplikasi</span>
            <span aria-hidden="true">·</span>
            <span style="color:var(--status-active-fg);"><strong>${u.aktif.toLocaleString("id-ID")}</strong> aktif</span>
            <span aria-hidden="true">·</span>
            <span>${r.length} kurasi</span>
            <span aria-hidden="true">·</span>
            <span>Sinkron ${i(G(e.syncedAt))}</span>
          </div>
        </div>

        <div class="search-tray">
          <span class="search-tray-icon">${p("search",17)}</span>
          <input
            id="search-input"
            class="search-input"
            type="search"
            value="${i(a.query)}"
            placeholder="Cari dari ${u.total.toLocaleString("id-ID")} aplikasi (mis. 'pengganti YouTube', 'debloat hp', 'kompres pdf', 'password manager')..."
            aria-label="Cari aplikasi Android open-source berdasarkan nama, fungsi, atau alternatif"
            autocomplete="off"
          />
          ${a.query?`<button type="button" class="btn btn-sm btn-quiet" id="clear-search-btn" aria-label="Hapus kata kunci">${p("close",14)}<span>Hapus</span></button>`:'<kbd class="kbd-hint" title="Tekan / untuk langsung mengetik">/</kbd>'}
        </div>

        <div class="intent-row">
          <span class="intent-label">Coba:</span>
          ${ke.map(d=>`<button type="button" class="intent-chip" data-quick-intent="${i(d)}">${i(d)}</button>`).join("")}
        </div>
      </section>

      <div class="directory-layout">
        <aside id="filter-sidebar" class="filter-sidebar ${a.mobileFiltersOpen?"is-open":""}" aria-label="Penyaring Katalog">
          <div class="filter-sidebar-header">
            <h2 class="filter-sidebar-title">Penyaring</h2>
            ${x.length?'<button type="button" class="btn btn-sm btn-quiet" data-reset-filters style="padding:3px 7px;">Reset</button>':""}
          </div>

          <div class="filter-group">
            <h3 class="filter-group-title">Status Pemeliharaan</h3>
            ${[{id:"all",label:"Semua Status",count:k.status.all},{id:"aktif",label:"Aktif Dirawat",count:k.status.aktif},{id:"jarang",label:"Jarang Diperbarui",count:k.status.jarang},{id:"arsip",label:"Tidak Aktif / Diarsipkan",count:k.status.arsip}].map(d=>`
                  <button
                    type="button"
                    class="filter-option ${a.status===d.id?"is-active":""}"
                    data-filter-status="${d.id}"
                  >
                    <span class="filter-option-left">${i(d.label)}</span>
                    <span class="filter-count">${d.count}</span>
                  </button>
                `).join("")}
          </div>

          <div class="filter-group">
            <h3 class="filter-group-title">Rilis &amp; Kebersihan</h3>
            <label class="filter-check">
              <input type="checkbox" data-filter-channel="apkDirect" ${a.channels.includes("apkDirect")?"checked":""} />
              <span>APK Langsung</span>
              <span class="filter-count">${k.channels.apkDirect}</span>
            </label>
            <label class="filter-check">
              <input type="checkbox" data-filter-channel="fdroid" ${a.channels.includes("fdroid")?"checked":""} />
              <span>F-Droid</span>
              <span class="filter-count">${k.channels.fdroid}</span>
            </label>
            <label class="filter-check">
              <input type="checkbox" data-filter-channel="izzy" ${a.channels.includes("izzy")?"checked":""} />
              <span>IzzyOnDroid</span>
              <span class="filter-count">${k.channels.izzy}</span>
            </label>
            <label class="filter-check" title="Hanya tampilkan aplikasi tanpa catatan Anti-Features di F-Droid/IzzyOnDroid">
              <input type="checkbox" id="filter-clean-privacy" ${a.cleanPrivacyOnly?"checked":""} />
              <span>Bebas Anti-Features</span>
              <span class="filter-count">${k.cleanPrivacy}</span>
            </label>
          </div>

          <div class="filter-group">
            <h3 class="filter-group-title">Kategori</h3>
            <button
              type="button"
              class="filter-option ${a.category==="all"?"is-active":""}"
              data-filter-category="all"
            >
              <span>Semua Kategori</span>
              <span class="filter-count">${k.categories.all}</span>
            </button>
            ${O.map(d=>`
                <button
                  type="button"
                  class="filter-option ${a.category===d.id?"is-active":""}"
                  data-filter-category="${d.id}"
                >
                  <span>${i(d.label)}</span>
                  <span class="filter-count">${k.categories[d.id]||0}</span>
                </button>
              `).join("")}
          </div>

          <div class="filter-group">
            <h3 class="filter-group-title">Ukuran APK</h3>
            ${[{id:"all",label:"Semua Ukuran",count:k.sizes.all},{id:"lt10",label:"Ringan (< 10 MB)",count:k.sizes.lt10},{id:"10to30",label:"Menengah (10–30 MB)",count:k.sizes["10to30"]},{id:"gt30",label:"Besar (> 30 MB)",count:k.sizes.gt30}].map(d=>`
                  <button
                    type="button"
                    class="filter-option ${a.sizeBucket===d.id?"is-active":""}"
                    data-filter-size="${d.id}"
                  >
                    <span>${i(d.label)}</span>
                    <span class="filter-count">${d.count}</span>
                  </button>
                `).join("")}
          </div>

          <div class="filter-group">
            <label for="filter-license-select" class="filter-group-title" style="display:block;">Lisensi</label>
            <select id="filter-license-select" class="filter-select">
              <option value="all" ${a.license==="all"?"selected":""}>Semua Lisensi (${k.licenses.all})</option>
              ${ba.map(d=>`<option value="${d}" ${a.license===d?"selected":""}>${d} (${k.licenses[d]||0})</option>`).join("")}
              <option value="Lainnya" ${a.license==="Lainnya"?"selected":""}>Lainnya (${k.licenses.Lainnya||0})</option>
            </select>
          </div>
        </aside>

        <section aria-label="Hasil Direktori Aplikasi">
          <div class="results-toolbar">
            <div class="results-summary">
              <div class="segmented" role="group" aria-label="Cakupan direktori">
                <button
                  type="button"
                  id="scope-curated-btn"
                  class="segmented-btn ${!m&&a.scope==="curated"?"is-active":""}"
                  data-scope="curated"
                >
                  <span>Pilihan Kurasi</span>
                  <span class="scope-count mono">${r.length}</span>
                </button>
                <button
                  type="button"
                  id="scope-all-btn"
                  class="segmented-btn ${m||a.scope==="all"?"is-active":""}"
                  data-scope="all"
                  title="Tampilkan seluruh indeks F-Droid & IzzyOnDroid yang telah disaring"
                >
                  <span>Semua Indeks</span>
                  <span class="scope-count mono">${D?n.length.toLocaleString("id-ID"):"..."}</span>
                </button>
              </div>
              <span class="bias-hint" id="results-count-label">
                ${A.totalItems.toLocaleString("id-ID")} hasil${m?" di seluruh indeks":""}
              </span>
            </div>

            <div class="toolbar-controls">
              <button
                type="button"
                class="btn btn-sm mobile-filter-inline-btn"
                id="mobile-filter-toggle-btn"
                aria-expanded="${a.mobileFiltersOpen?"true":"false"}"
                aria-controls="filter-sidebar"
              >
                ${p("filter",14)}
                <span>Filter${x.length?` (${x.length})`:""}</span>
              </button>

              <label for="sort-select" class="sr-only">Urutkan aplikasi</label>
              <select id="sort-select" class="sort-select">
                <option value="health" ${a.sort==="health"?"selected":""}>Urut: Kesehatan</option>
                <option value="newest" ${a.sort==="newest"?"selected":""}>Urut: Rilis Terbaru</option>
                <option value="smallest" ${a.sort==="smallest"?"selected":""}>Urut: Ukuran Terkecil</option>
                <option value="momentum" ${a.sort==="momentum"?"selected":""}>Urut: Momentum</option>
                <option value="name" ${a.sort==="name"?"selected":""}>Urut: Nama (A–Z)</option>
              </select>

              <div class="segmented" role="group" aria-label="Mode tampilan daftar">
                <button
                  type="button"
                  id="view-mode-ledger"
                  class="segmented-btn ${a.viewMode==="ledger"?"is-active":""}"
                  aria-pressed="${a.viewMode==="ledger"}"
                  title="Tampilan Indeks"
                >
                  ${p("list",14)}
                  <span class="seg-label">Indeks</span>
                </button>
                <button
                  type="button"
                  id="view-mode-grid"
                  class="segmented-btn ${a.viewMode==="grid"?"is-active":""}"
                  aria-pressed="${a.viewMode==="grid"}"
                  title="Tampilan Katalog"
                >
                  ${p("grid",14)}
                  <span class="seg-label">Katalog</span>
                </button>
              </div>
            </div>
          </div>

          ${x.length>0?`
                <div class="active-chips" aria-label="Filter aktif">
                  ${x.map(d=>`
                        <button type="button" class="active-chip" data-remove-chip="${i(d.key)}">
                          <span>${i(d.label)}</span>
                          ${p("close",12)}
                        </button>
                      `).join("")}
                  <button type="button" class="btn btn-sm btn-quiet" data-reset-filters>Reset</button>
                </div>
              `:""}

          ${A.items.length===0?`
                <div class="empty-state">
                  <p style="margin:0 0 8px;font-weight:700;font-size:16px;">Tidak ada aplikasi yang cocok dengan kriteria saat ini.</p>
                  <p style="margin:0 0 16px;font-size:14px;color:var(--ink-secondary);">
                    Coba hapus sebagian filter atau cari dengan fungsi umum seperti "catatan offline", "kompres pdf", atau "password manager".
                  </p>
                  <button type="button" class="btn btn-primary" data-reset-filters>Tampilkan Semua Aplikasi</button>
                </div>
              `:a.viewMode==="grid"?`<div class="catalog-grid">${A.items.map(d=>fe(d,z,l,o)).join("")}</div>`:`
                  <div class="ledger-list">
                    <div class="ledger-head-row" aria-hidden="true">
                      <span>Aplikasi</span>
                      <span>Rilis &amp; Ukuran</span>
                      <span>Ritme</span>
                      <span style="text-align:right;">Aksi</span>
                    </div>
                    ${A.items.map(d=>be(d,z,l,o)).join("")}
                  </div>
                `}

          ${ve(A)}

          <div class="teaser-strip">
            <div>
              <strong style="display:block;font-size:14.5px;">Siapkan HP baru atau cari daftar tematik?</strong>
              <span style="font-size:13px;color:var(--ink-secondary);">
                Jelajahi ${E.length} koleksi kurasi siap pakai atau ajukan repository baru.
              </span>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <a href="#/koleksi" class="btn btn-sm">Koleksi Kurasi</a>
              <a href="#/ajukan" class="btn btn-sm">Ajukan Repo</a>
            </div>
          </div>
        </section>
      </div>
    </div>
  `}function we(a,t=null){const n=Array.isArray(a.screenshots)?a.screenshots:[];return n.length===0?`
      <div class="screenshot-empty">
        <p style="margin:0 0 6px;font-weight:600;color:var(--ink-primary);">
          Screenshot tidak tersedia di metadata publik repository.
        </p>
        <p style="margin:0 0 10px;font-size:13.5px;color:var(--ink-secondary);">
          Repository resmi <span class="mono">${i(a.repo)}</span> tidak menyertakan berkas pratinjau antarmuka pada metadata Fastlane atau README-nya.
        </p>
        <a href="${i(Y(a.repo))}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">
          <span>Lihat Repository Resmi</span>
          ${p("external",13)}
        </a>
      </div>
    `:`
    <div class="screenshot-strip" role="region" aria-label="Galeri screenshot resmi ${i(a.name)}">
      ${n.map((r,e)=>`
            <button
              type="button"
              class="screenshot-thumb-btn"
              data-open-lightbox="${i(r)}"
              aria-label="Perbesar screenshot ${e+1} dari ${i(a.name)}"
            >
              <img
                src="${i(r)}"
                alt="Screenshot antarmuka ${i(a.name)} #${e+1}"
                class="screenshot-thumb-img"
                loading="lazy"
                decoding="async"
                referrerpolicy="no-referrer"
                onerror="this.closest('button').remove()"
              />
            </button>
          `).join("")}
    </div>
    <div class="screenshot-caption">
      <span>Screenshot resmi dari repository <a href="${i(Y(a.repo))}" target="_blank" rel="noopener noreferrer" class="mono" style="text-decoration:underline;">${i(a.repo)}</a></span>
      <span>Klik gambar untuk memperbesar</span>
    </div>
    ${t?`
          <div class="lightbox-backdrop" id="screenshot-lightbox" role="dialog" aria-modal="true" aria-label="Pratinjau screenshot ukuran penuh">
            <div class="lightbox-inner">
              <button type="button" class="btn btn-icon lightbox-close" id="close-lightbox-btn" aria-label="Tutup pratinjau">
                ${p("close",18)}
              </button>
              <img src="${i(t)}" alt="Pratinjau ukuran penuh ${i(a.name)}" class="lightbox-img" referrerpolicy="no-referrer" />
            </div>
          </div>
        `:""}
  `}const Me=new Map(O.map(a=>[a.id,a.label]));function Pe(a,t,n,r){var f,c,g,y,P;const e=C(a);if(!e)return!va()&&String(a||"").startsWith("pkg-")?`
        <div class="container page-main" id="main-content">
          <div class="empty-state">
            <p style="margin:0 0 8px;font-weight:600;">Memuat detail aplikasi dari indeks F-Droid / IzzyOnDroid...</p>
            <p class="mono" style="margin:0;font-size:12px;color:var(--ink-muted);">${i(a)}</p>
          </div>
        </div>
      `:`
      <div class="container page-main" id="main-content">
        <div class="empty-state">
          <h1 class="page-title">Aplikasi Tidak Ditemukan</h1>
          <p style="color:var(--ink-secondary);margin-bottom:18px;">
            Entri dengan slug <code>${i(a)}</code> belum tersedia di direktori.
          </p>
          <a href="#/" class="btn btn-primary">Kembali ke Direktori</a>
        </div>
      </div>
    `;const o=Z(),l=H(e.status),u=Ma(e,o),h=n.includes(e.slug),k=e.successorSlug?C(e.successorSlug):null,v=Me.get(e.category)||e.category,A=Math.max(1,...e.activitySeries||[1]),z=K(e),x=z.includes("github.com")&&!!e.repo,D=e.apkDownloadUrl?e.apkDownloadUrl:e.apkDirect?ea(e):e.fdroidUrl||e.izzyUrl||ea(e),m=e.apkDownloadUrl?"Unduh APK Langsung":e.apkDirect?"Unduh APK Resmi":"Pasang via F-Droid",d=t.obtainiumMode||"url",S=d==="deeplink"?Va(e):d==="json"?qa(e):z,$=`https://github.com/ridhozahrann/FOSS-Tracker/issues/new?title=${encodeURIComponent(`[Laporan Data] ${e.name} (${e.packageId||e.repo})`)}&body=${encodeURIComponent(`Aplikasi: ${e.name}
Paket/Repo: ${e.packageId||e.repo}
Jenis Masalah: 
Keterangan:
`)}`,j=Array.isArray(e.antiFeatures)?e.antiFeatures:[];return`
    <div class="container page-main" id="main-content">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Direktori</a>
        <span aria-hidden="true">/</span>
        <a href="#/" data-filter-from-detail="${i(e.category)}">${i(v)}</a>
        <span aria-hidden="true">/</span>
        <span style="color:var(--ink-primary);font-weight:600;">${i(e.name)}</span>
      </nav>

      <header class="detail-header">
        <div class="detail-identity">
          ${_(e,!0)}
          <div style="min-width:0;">
            <div style="display:flex;align-items:center;flex-wrap:wrap;gap:10px;">
              <h1 class="detail-title">${i(e.name)}</h1>
              <span class="status-badge status-${l.tone}">
                <span class="status-dot" aria-hidden="true"></span>
                <span>${i(l.label)}</span>
              </span>
              ${e.curated?'<span class="tag tag-match">Pilihan Kurasi</span>':'<span class="tag">Indeks Luas</span>'}
            </div>
            <div style="display:flex;align-items:center;flex-wrap:wrap;gap:8px 14px;margin-top:4px;font-size:13px;color:var(--ink-secondary);">
              <a href="${i(z)}" target="_blank" rel="noopener noreferrer" class="mono" style="text-decoration:underline;text-underline-offset:3px;">
                ${i(e.repo||e.packageId)}
              </a>
              ${e.packageId?`<span class="mono" style="color:var(--ink-muted);">${i(e.packageId)}</span>`:""}
              <span class="mono">${i(e.license)}</span>
              <span class="mono">~${e.apkSizeMb} MB</span>
              ${e.apkArchNote?`<span>${i(e.apkArchNote)}</span>`:""}
            </div>
          </div>
        </div>

        <div class="detail-actions">
          <a
            href="${i(D)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-primary"
            id="detail-primary-download"
          >
            ${p("download",15)}
            <span>${m}</span>
            ${p("external",13)}
          </a>
          <button
            type="button"
            class="btn"
            id="detail-copy-obtainium-quick"
            data-copy-text="${i(z)}"
          >
            ${p("copy",15)}
            <span>Salin untuk Obtainium</span>
          </button>
          <button
            type="button"
            class="btn ${h?"btn-primary":""}"
            id="detail-toggle-save"
            data-toggle-save="${i(e.slug)}"
          >
            ${p(h?"bookmarkFilled":"bookmark",15)}
            <span>${h?"Tersimpan":"Simpan"}</span>
          </button>
        </div>
      </header>

      ${e.status==="arsip"?`
            <div class="alert-banner" role="alert">
              <div>
                <strong style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">
                  ${p("alert",16)}
                  <span>Proyek Ini Tidak Lagi Aktif / Diarsipkan</span>
                </strong>
                <div style="font-size:13.8px;">
                  ${i(e.archivedReason||"Repository sudah lama tidak merilis pembaruan dan berisiko tidak kompatibel dengan Android terbaru.")}
                </div>
              </div>
              ${k?`
                    <a href="#/app/${i(k.slug)}" class="btn btn-sm btn-primary">
                      <span>Buka Penerus: ${i(k.name)}</span>
                      ${p("arrowRight",14)}
                    </a>
                  `:""}
            </div>
          `:""}

      ${e.curated?`
            <section class="summary-10s" aria-labelledby="summary-10s-title">
              <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
                <h2 id="summary-10s-title" class="section-eyebrow" style="margin:0;">Ringkasan 10 Detik</h2>
                <div style="display:flex;align-items:center;flex-wrap:wrap;gap:6px;">
                  <span style="font-size:12px;color:var(--ink-muted);font-weight:600;">Alternatif dari:</span>
                  ${(e.alternatives||[]).map(M=>`
                        <button type="button" class="tag" data-search-alt="${i(M)}" title="Cari pengganti ${i(M)} di direktori">
                          ${i(M)}
                        </button>
                      `).join("")}
                </div>
              </div>
              <div class="summary-grid">
                <div class="summary-block">
                  <h3>Fungsi Utama</h3>
                  <p>${i(((f=e.summary10s)==null?void 0:f.fungsi)||e.tagline)}</p>
                </div>
                <div class="summary-block">
                  <h3>Cocok Untuk</h3>
                  <p>${i(((c=e.summary10s)==null?void 0:c.cocokUntuk)||"Pengguna Android harian")}</p>
                </div>
                <div class="summary-block">
                  <h3>Catatan Sebelum Pasang</h3>
                  <p>${i(((g=e.summary10s)==null?void 0:g.catatan)||"-")}</p>
                </div>
              </div>
            </section>
          `:`
            <section class="summary-10s" aria-labelledby="summary-10s-title">
              <h2 id="summary-10s-title" class="section-eyebrow" style="margin-bottom:8px;">Ringkasan Proyek (${i(e.dataSource)})</h2>
              <p style="margin:0 0 6px;font-weight:600;color:var(--ink-primary);">${i(e.tagline)}</p>
              ${e.description?`<p style="margin:0;font-size:13.8px;color:var(--ink-secondary);">${i(e.description)}</p>`:""}
            </section>
          `}

      <div class="detail-columns">
        <div>
          <section class="panel" aria-labelledby="preview-heading">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
              <h2 id="preview-heading" class="panel-title" style="margin:0;">Screenshot Antarmuka</h2>
              <span class="mono" style="font-size:11.5px;color:var(--ink-muted);">
                ${e.screenshots&&e.screenshots.length>0?`${e.screenshots.length} tangkapan layar`:"Metadata publik"}
              </span>
            </div>
            ${we(e,t.lightboxUrl)}
          </section>

          ${Array.isArray(e.features)&&e.features.length>0?`
                <section class="panel" aria-labelledby="features-heading">
                  <h2 id="features-heading" class="panel-title">Fitur Utama</h2>
                  <ul class="feature-list">
                    ${e.features.map(M=>`<li>${i(M)}</li>`).join("")}
                  </ul>
                </section>
              `:""}

          ${Array.isArray(e.releases)&&e.releases.length>0?`
                <section class="panel" aria-labelledby="releases-heading">
                  <h2 id="releases-heading" class="panel-title">Riwayat Rilis &amp; Catatan Perubahan</h2>
                  <div>
                    ${e.releases.map(M=>`
                          <div class="release-item">
                            <div class="release-head">
                              <div style="display:flex;align-items:center;gap:8px;">
                                <span class="mono" style="font-weight:700;">${i(M.version)}</span>
                                <span class="tag mono">${M.sizeMb} MB</span>
                              </div>
                              <span class="mono" style="font-size:12px;color:var(--ink-muted);">
                                ${i(G(M.date))} (${i(T(M.date,o))})
                              </span>
                            </div>
                            <ul class="release-notes">
                              ${(M.notes||[]).map(w=>`<li>${i(w)}</li>`).join("")}
                            </ul>
                          </div>
                        `).join("")}
                  </div>
                </section>
              `:""}

          <section class="panel" aria-labelledby="antifeature-heading">
            <h2 id="antifeature-heading" class="panel-title">Audit Privasi &amp; Anti-Features</h2>
            ${j.length===0?`
                  <div style="display:flex;align-items:center;gap:8px;color:var(--status-active-fg);font-size:13.8px;font-weight:600;">
                    ${p("check",16)}
                    <span>Bersih — tidak ada catatan Anti-Features (tanpa iklan, tanpa pelacak, tanpa dependensi tertutup) pada indeks F-Droid / IzzyOnDroid.</span>
                  </div>
                `:`
                  <div style="display:flex;flex-direction:column;gap:8px;">
                    ${j.map(M=>{const w=Ea(M);return`
                          <div style="padding:10px 12px;border-radius:var(--radius-sm);background:var(--status-slow-bg);color:var(--status-slow-fg);font-size:13px;">
                            <strong>${i(w.label)}</strong> <span class="mono">(${i(M)})</span>
                            <div style="margin-top:2px;opacity:0.92;">${i(w.detail)}</div>
                          </div>
                        `}).join("")}
                  </div>
                `}
          </section>
        </div>

        <aside aria-label="Indikator Kesehatan dan Distribusi">
          <section class="panel">
            <h2 class="panel-title">Ringkasan Kesehatan Proyek</h2>
            <div class="health-score-row">
              <div>
                <div style="font-size:12px;color:var(--ink-muted);font-weight:600;">Indeks Kelayakan</div>
                <div style="font-size:12.5px;color:var(--ink-secondary);max-width:210px;">
                  ${i(l.criterion)}
                </div>
              </div>
              <div style="text-align:right;">
                <div class="health-score-num" style="color:var(--status-${l.tone}-fg);">${u}<span style="font-size:13px;color:var(--ink-muted);">/100</span></div>
                ${e.recentMomentum?`<div class="mono" style="font-size:11px;color:var(--ink-muted);">${i(e.recentMomentum)}</div>`:""}
              </div>
            </div>

            <div class="health-kv" style="margin-bottom:6px;">
              <span class="health-k">Rilis terbaru</span>
              <span class="health-v">${i(e.latestVersion||"—")} · ${i(G(e.latestReleaseDate))}</span>
            </div>
            ${e.lastCommitDate?`
                  <div class="health-kv" style="margin-bottom:6px;">
                    <span class="health-k">Aktivitas kode terakhir</span>
                    <span class="health-v">${i(G(e.lastCommitDate))} (${i(T(e.lastCommitDate,o))})</span>
                  </div>
                `:""}
            ${e.minSdk||e.targetSdk?`
                  <div class="health-kv" style="margin-bottom:6px;">
                    <span class="health-k">Kompatibilitas Android</span>
                    <span class="health-v">Min ${i(J(e.minSdk))} · Target ${i(J(e.targetSdk))}</span>
                  </div>
                `:""}
            ${e.issueHealth?`
                  <div class="health-kv" style="margin-bottom:6px;">
                    <span class="health-k">Issue terbuka / ditutup 90h</span>
                    <span class="health-v">${e.issueHealth.open??"—"} / ${e.issueHealth.closed90d??"—"}</span>
                  </div>
                `:""}
            ${e.stars?`
                  <div class="health-kv" style="margin-bottom:10px;">
                    <span class="health-k">GitHub Stars (referensi sekunder)</span>
                    <span class="health-v">${i(_a(e.stars))}</span>
                  </div>
                `:""}

            ${Array.isArray(e.activitySeries)&&e.activitySeries.length>0?`
                  <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border-hairline);">
                    <div style="font-size:12px;font-weight:600;color:var(--ink-muted);">Ritme Pembaruan 12 Periode</div>
                    <div class="activity-bars" aria-hidden="true">
                      ${e.activitySeries.map(M=>{const w=Math.max(8,Math.round(M/A*100));return`<span class="activity-bar ${M===0?"is-zero":""}" style="height:${M===0?10:w}%;"></span>`}).join("")}
                    </div>
                  </div>
                `:""}

            ${e.apkSha256?`
                  <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border-hairline);">
                    <div style="font-size:12px;font-weight:600;color:var(--ink-muted);">SHA-256 APK Resmi</div>
                    <div class="copy-well">
                      <code title="${i(e.apkSha256)}">${i(e.apkSha256)}</code>
                      <button type="button" class="btn btn-sm" data-copy-text="${i(e.apkSha256)}" aria-label="Salin checksum SHA-256">
                        ${p("copy",13)}
                      </button>
                    </div>
                  </div>
                `:""}

            ${e.docsChecklist?`
                  <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border-hairline);">
                    <div style="font-size:12px;font-weight:600;color:var(--ink-muted);">Kelengkapan Dokumentasi</div>
                    <div class="checklist">
                      <span class="check-pill">${e.docsChecklist.readme?p("check",13):p("close",13)} README jelas</span>
                      <span class="check-pill">${e.docsChecklist.licenseFile?p("check",13):p("close",13)} File Lisensi</span>
                      <span class="check-pill">${e.docsChecklist.changelog?p("check",13):p("close",13)} Changelog</span>
                      <span class="check-pill">${e.docsChecklist.reproducible?p("check",13):p("close",13)} Build Terverifikasi</span>
                    </div>
                  </div>
                `:""}

            <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border-hairline);">
              <div style="font-size:11.5px;color:var(--ink-muted);margin-bottom:8px;">
                Sumber data: <strong>${i(e.dataSource)}</strong>
              </div>
              ${x?`
                    <button
                      type="button"
                      class="btn btn-sm"
                      id="verify-live-github-btn"
                      data-verify-repo="${i(e.repo)}"
                      style="width:100%;"
                      ${t.liveLoading?"disabled":""}
                    >
                      ${p("refresh",14)}
                      <span>${t.liveLoading?"Menghubungi GitHub API...":"Periksa Live GitHub API"}</span>
                    </button>
                  `:""}
              ${r?`
                    <div style="margin-top:10px;padding:10px;border-radius:var(--radius-sm);background:var(--accent-soft);font-size:12px;">
                      <strong style="color:var(--accent);display:block;margin-bottom:3px;">Data Live GitHub API</strong>
                      <div class="mono">Tag: ${i(((y=r.latestRelease)==null?void 0:y.tag)||"—")} · Push: ${i(r.pushedAt||"—")}</div>
                      <div>${(P=r.latestRelease)!=null&&P.apkAsset?`APK: ${i(r.latestRelease.apkAsset.name)} (${r.latestRelease.apkAsset.sizeMb} MB)`:"Tidak ada aset .apk pada rilis terbaru."}</div>
                    </div>
                  `:t.liveError?`
                      <div style="margin-top:10px;padding:9px;border-radius:var(--radius-sm);background:var(--status-slow-bg);color:var(--status-slow-fg);font-size:12px;">
                        ${i(t.liveError)}
                      </div>
                    `:""}
            </div>
          </section>

          <section class="panel">
            <h2 class="panel-title">Kanal Distribusi &amp; Obtainium</h2>
            <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">
              ${e.apkDownloadUrl?`
                    <a href="${i(e.apkDownloadUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="justify-content:space-between;">
                      <span>Unduh Berkas .apk (${e.apkSizeMb} MB)</span>
                      ${p("download",13)}
                    </a>
                  `:""}
              ${x?`
                    <a href="${i(ea(e))}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="justify-content:space-between;">
                      <span>GitHub Releases Resmi</span>
                      ${p("external",13)}
                    </a>
                  `:""}
              <a href="${i(z)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="justify-content:space-between;">
                <span>Kode Sumber Repository</span>
                ${p("external",13)}
              </a>
              ${e.fdroidUrl?`<a href="${i(e.fdroidUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="justify-content:space-between;"><span>Paket di F-Droid</span>${p("external",13)}</a>`:""}
              ${e.izzyUrl?`<a href="${i(e.izzyUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="justify-content:space-between;"><span>Paket di IzzyOnDroid</span>${p("external",13)}</a>`:""}
            </div>

            <div style="font-size:12.5px;font-weight:600;margin-bottom:6px;">Salin untuk Pelacak Obtainium:</div>
            <div class="segmented" style="width:100%;">
              <button type="button" class="segmented-btn ${d==="url"?"is-active":""}" data-obtainium-mode="url" style="flex:1;">URL Repo</button>
              <button type="button" class="segmented-btn ${d==="deeplink"?"is-active":""}" data-obtainium-mode="deeplink" style="flex:1;">Deep Link</button>
              <button type="button" class="segmented-btn ${d==="json"?"is-active":""}" data-obtainium-mode="json" style="flex:1;">JSON</button>
            </div>
            <div class="copy-well">
              <code title="${i(S)}">${i(d==="json"?S.replace(/\s+/g," "):S)}</code>
              <button type="button" class="btn btn-sm" id="copy-obtainium-mode-btn" data-copy-text="${i(S)}">
                ${p("copy",13)}
                <span>Salin</span>
              </button>
            </div>
          </section>

          <section class="panel">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <h2 class="panel-title" style="margin:0;font-size:1.1rem;">Laporkan Data Usang</h2>
              <button type="button" class="btn btn-sm" id="toggle-report-form-btn">
                ${p("flag",13)}
                <span>${t.reportOpen?"Tutup":"Laporkan"}</span>
              </button>
            </div>
            <p style="font-size:12.5px;color:var(--ink-secondary);margin:8px 0 0;">
              Tautan rilis rusak, proyek berubah status jadi arsip, atau ukuran APK berubah?
            </p>

            ${t.reportOpen?`
                  <form id="issue-report-form" data-report-slug="${i(e.slug)}" style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border-hairline);">
                    <div class="field">
                      <label for="report-reason">Jenis Koreksi</label>
                      <select id="report-reason" class="filter-select" required>
                        <option value="Tautan rilis / APK rusak">Tautan rilis / APK rusak</option>
                        <option value="Proyek sudah tidak aktif / diarsipkan">Proyek sudah tidak aktif / diarsipkan</option>
                        <option value="Informasi versi atau lisensi usang">Informasi versi atau lisensi usang</option>
                        <option value="Tersedia kanal F-Droid / IzzyOnDroid baru">Tersedia kanal F-Droid / IzzyOnDroid baru</option>
                      </select>
                    </div>
                    <div class="field">
                      <label for="report-notes">Catatan Singkat</label>
                      <textarea id="report-notes" class="textarea" rows="3" placeholder="Jelaskan temuan atau tautan koreksi..." required></textarea>
                    </div>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                      <button type="submit" class="btn btn-sm btn-primary">Simpan Laporan Lokal</button>
                      <a href="${i($)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">
                        <span>Buka GitHub Issue</span>
                        ${p("external",13)}
                      </a>
                    </div>
                  </form>
                `:""}
          </section>
        </aside>
      </div>
    </div>
  `}function ja(a){return(a.appSlugs||[]).map(t=>C(t)).filter(Boolean)}function Ae(){return`
    <div class="container page-main" id="main-content">
      <section class="command-strip">
        <div class="command-top" style="margin-bottom:0;">
          <div>
            <h1 class="page-title">Koleksi Kurasi Tematik</h1>
            <p class="page-subtitle">
              Daftar aplikasi pilihan berbasis skenario penggunaan nyata—siap dibandingkan, disimpan ke Daftar Pilihan, dan diekspor sekaligus ke Obtainium.
            </p>
          </div>
          <a href="#/" class="btn btn-sm">
            ${p("arrowLeft",14)}
            <span>Kembali ke Direktori</span>
          </a>
        </div>
      </section>

      <div class="collections-grid">
        ${E.map(a=>{const t=ja(a),n=t.reduce((r,e)=>r+(Number(e.apkSizeMb)||0),0);return`
            <article class="collection-card">
              <div>
                <div class="mono" style="font-size:11.5px;color:var(--ink-muted);margin-bottom:8px;">
                  ${t.length} aplikasi · ~${n.toFixed(1)} MB total · Target: ${i(a.audience)}
                </div>
                <h2 class="collection-card-title">
                  <a href="#/koleksi/${i(a.slug)}" style="text-decoration:none;">
                    ${i(a.title)}
                  </a>
                </h2>
                <p style="margin:0 0 14px;font-size:14px;color:var(--ink-secondary);">
                  ${i(a.subtitle)}
                </p>

                <div style="display:flex;align-items:center;flex-wrap:wrap;gap:8px;">
                  ${t.map(r=>`
                        <a href="#/app/${i(r.slug)}" class="tag" style="padding:4px 8px;gap:6px;">
                          <span>${i(r.name)}</span>
                        </a>
                      `).join("")}
                </div>
              </div>

              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:14px;border-top:1px solid var(--border-hairline);flex-wrap:wrap;">
                <a href="#/koleksi/${i(a.slug)}" class="btn btn-sm btn-primary">
                  <span>Buka Perbandingan</span>
                  ${p("arrowRight",14)}
                </a>
                <button
                  type="button"
                  class="btn btn-sm"
                  data-save-collection="${i(a.slug)}"
                >
                  ${p("bookmark",14)}
                  <span>Simpan Semua</span>
                </button>
              </div>
            </article>
          `}).join("")}
      </div>
    </div>
  `}function xe(a,t){const n=E.find(u=>u.slug===a);if(!n)return`
      <div class="container page-main" id="main-content">
        <div class="empty-state">
          <h1 class="page-title">Koleksi Tidak Ditemukan</h1>
          <a href="#/koleksi" class="btn btn-primary">Lihat Semua Koleksi</a>
        </div>
      </div>
    `;const r=ja(n),e=Z(),o=r.reduce((u,h)=>u+(Number(h.apkSizeMb)||0),0),l=new Set(t);return`
    <div class="container page-main" id="main-content">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Direktori</a>
        <span aria-hidden="true">/</span>
        <a href="#/koleksi">Koleksi Kurasi</a>
        <span aria-hidden="true">/</span>
        <span style="color:var(--ink-primary);font-weight:600;">${i(n.title)}</span>
      </nav>

      <section class="command-strip">
        <div class="command-top" style="margin-bottom:14px;">
          <div>
            <h1 class="page-title">${i(n.title)}</h1>
            <p class="page-subtitle">${i(n.subtitle)}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" id="col-save-all-btn" data-save-collection="${i(n.slug)}">
              ${p("bookmark",15)}
              <span>Simpan Semua ke Daftar Pilihan</span>
            </button>
            <button type="button" class="btn" id="col-download-obtainium-btn" data-export-collection="${i(n.slug)}">
              ${p("download",15)}
              <span>Unduh Obtainium JSON</span>
            </button>
          </div>
        </div>
        <p style="margin:0;padding:12px 14px;background:var(--bg-surface);border:1px solid var(--border-hairline);border-radius:var(--radius-sm);font-size:13.5px;color:var(--ink-secondary);">
          <strong>Catatan Kurator:</strong> ${i(n.editorialNote)}
          <span class="mono" style="margin-left:8px;color:var(--ink-muted);">(${r.length} aplikasi · ~${o.toFixed(1)} MB)</span>
        </p>
      </section>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Aplikasi</th>
              <th>Menggantikan</th>
              <th>Status &amp; Rilis</th>
              <th>Ukuran APK</th>
              <th>Kanal Rilis</th>
              <th style="text-align:right;">Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${r.map(u=>{const h=H(u.status),k=l.has(u.slug);return`
                  <tr>
                    <td>
                      <div style="display:flex;align-items:center;gap:10px;">
                        ${_(u)}
                        <div>
                          <a href="#/app/${i(u.slug)}" class="app-name-link" style="font-size:14.5px;">${i(u.name)}</a>
                          <div style="font-size:12.5px;color:var(--ink-secondary);max-width:340px;">${i(u.tagline)}</div>
                        </div>
                      </div>
                    </td>
                    <td>${i((u.alternatives||[]).slice(0,2).join(", ")||"—")}</td>
                    <td>
                      <span class="status-badge status-${h.tone}">${i(h.shortLabel)}</span>
                      <div class="mono" style="font-size:11.5px;color:var(--ink-muted);margin-top:4px;">
                        ${i(u.latestVersion)} · ${i(T(u.latestReleaseDate,e))}
                      </div>
                    </td>
                    <td class="mono">${u.apkSizeMb} MB</td>
                    <td>
                      <div style="display:flex;gap:5px;flex-wrap:wrap;">
                        ${u.apkDirect?'<span class="tag tag-apk">APK</span>':""}
                        ${u.fdroidUrl?'<span class="tag tag-fdroid">F-Droid</span>':""}
                        ${u.izzyUrl?'<span class="tag">Izzy</span>':""}
                      </div>
                    </td>
                    <td style="text-align:right;">
                      <div style="display:inline-flex;gap:6px;">
                        <a href="#/app/${i(u.slug)}" class="btn btn-sm">Detail</a>
                        <button
                          type="button"
                          class="btn btn-sm btn-icon ${k?"btn-primary":""}"
                          data-toggle-save="${i(u.slug)}"
                          aria-label="${k?"Hapus dari Daftar Pilihan":"Simpan ke Daftar Pilihan"}"
                        >
                          ${p(k?"bookmarkFilled":"bookmark",14)}
                        </button>
                      </div>
                    </td>
                  </tr>
                `}).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `}function De(a,t,n){const r=a.validation,e=!!(r&&r.ok),o=r&&r.repo?`https://github.com/ridhozahrann/FOSS-Tracker/issues/new?title=${encodeURIComponent(`[Pengajuan Aplikasi] ${r.repo}`)}&body=${encodeURIComponent(`Repository: https://github.com/${r.repo}
Kategori: ${a.category}
Alternatif dari: ${a.alternatives}
Ringkasan: ${a.summary}
Catatan: ${a.notes}`)}`:"https://github.com/ridhozahrann/FOSS-Tracker/issues/new";return`
    <div class="container page-main" id="main-content">
      <section class="command-strip">
        <div class="command-top" style="margin-bottom:0;">
          <div>
            <h1 class="page-title">Ajukan Repository &amp; Koreksi Data</h1>
            <p class="page-subtitle">
              Bantu menjaga kualitas direktori: sistem menjalankan 5 pemeriksaan awal untuk menolak <em>library</em>/SDK dan memastikan proyek benar-benar ditujukan bagi pengguna Android.
            </p>
          </div>
          <a href="#/" class="btn btn-sm">
            ${p("arrowLeft",14)}
            <span>Kembali ke Direktori</span>
          </a>
        </div>
      </section>

      <div class="form-grid">
        <section class="panel" aria-labelledby="submit-form-title">
          <h2 id="submit-form-title" class="panel-title">Form Pengajuan Repository GitHub</h2>

          <div style="margin-bottom:14px;">
            <div style="font-size:12px;font-weight:600;color:var(--ink-muted);margin-bottom:6px;">Coba uji validasi otomatis dengan contoh:</div>
            <div style="display:flex;flex-wrap:wrap;gap:7px;">
              <button type="button" class="intent-chip" id="preset-valid-btn" data-submit-preset="https://github.com/futo-org/grayjay-android">
                Contoh Repo Valid (Grayjay)
              </button>
              <button type="button" class="intent-chip" id="preset-library-btn" data-submit-preset="https://github.com/square/retrofit">
                Contoh Library / SDK (Ditolak)
              </button>
              <button type="button" class="intent-chip" id="preset-dup-btn" data-submit-preset="https://github.com/TeamNewPipe/NewPipe">
                Contoh Duplikat (NewPipe)
              </button>
            </div>
          </div>

          <form id="submit-repo-form">
            <div class="field">
              <label for="submit-repo-url">URL atau Slug Repository GitHub</label>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <input
                  id="submit-repo-url"
                  class="input"
                  style="flex:1;min-width:220px;"
                  type="text"
                  value="${i(a.repoInput)}"
                  placeholder="https://github.com/pemilik/aplikasi-android"
                  required
                />
                <button
                  type="button"
                  class="btn"
                  id="run-validation-btn"
                  ${a.validating?"disabled":""}
                >
                  ${p("shield",15)}
                  <span>${a.validating?"Memeriksa...":"Validasi Otomatis"}</span>
                </button>
              </div>
              <p class="field-hint">
                Pengecekan memanggil API publik GitHub secara langsung (tanpa login) dengan fallback simulasi untuk contoh uji.
              </p>
            </div>

            <div class="field">
              <label for="submit-category">Kategori Kebutuhan Harian</label>
              <select id="submit-category" class="filter-select">
                ${O.map(l=>`<option value="${l.id}" ${a.category===l.id?"selected":""}>${i(l.label)}</option>`).join("")}
              </select>
            </div>

            <div class="field">
              <label for="submit-alternatives">Alternatif Aplikasi Populer (opsional)</label>
              <input
                id="submit-alternatives"
                class="input"
                type="text"
                value="${i(a.alternatives)}"
                placeholder="Misal: YouTube, CamScanner, Google Photos"
              />
            </div>

            <div class="field">
              <label for="submit-summary">Ringkasan Fungsi (bahasa sederhana untuk pengguna harian)</label>
              <textarea
                id="submit-summary"
                class="textarea"
                rows="3"
                placeholder="Jelaskan dalam 1–2 kalimat apa kegunaan utama aplikasi ini tanpa jargon teknis..."
                required
              >${i(a.summary)}</textarea>
            </div>

            <div class="field">
              <label for="submit-notes">Catatan Penting Sebelum Pasang (opsional)</label>
              <input
                id="submit-notes"
                class="input"
                type="text"
                value="${i(a.notes)}"
                placeholder="Misal: Pilih APK arm64-v8a atau tersedia juga di F-Droid"
              />
            </div>

            <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding-top:6px;">
              <button
                type="submit"
                class="btn btn-primary"
                id="submit-entry-btn"
                ${e?"":"disabled"}
              >
                ${p("plus",15)}
                <span>Simpan Pengajuan Lokal</span>
              </button>
              <a
                href="${i(o)}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn"
              >
                <span>Kirim via GitHub Issue</span>
                ${p("external",14)}
              </a>
            </div>
            ${e?"":'<p class="field-hint" style="margin-top:8px;">Jalankan <strong>Validasi Otomatis</strong> hingga seluruh syarat wajib lolos sebelum menyimpan pengajuan.</p>'}
          </form>
        </section>

        <div>
          <section class="panel" aria-labelledby="validation-panel-title">
            <h2 id="validation-panel-title" class="panel-title">Panel Validasi Otomatis</h2>

            ${r?`
                  <div style="margin-bottom:12px;">
                    ${r.checks.map(l=>{const u=l.status==="pass"?"check":l.status==="warn"?"alert":"close";return`
                          <div class="check-step check-step-${l.status}">
                            <span style="flex-shrink:0;margin-top:2px;">${p(u,15)}</span>
                            <div style="min-width:0;">
                              <div style="font-size:13px;font-weight:700;">${i(l.label)}</div>
                              <div style="font-size:12.5px;opacity:0.92;">${i(l.detail)}</div>
                            </div>
                          </div>
                        `}).join("")}
                  </div>

                  ${r.metadata?`
                        <div style="padding:12px;border-radius:var(--radius-sm);background:var(--bg-subtle);font-size:12.5px;">
                          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px;">
                            <strong class="mono">${i(r.metadata.repo)}</strong>
                            <span class="tag">${i(r.metadata.sourceMode==="live"?"Live GitHub API":"Simulasi Uji")}</span>
                          </div>
                          <div style="color:var(--ink-secondary);margin-bottom:6px;">
                            ${i(r.metadata.description||"Tanpa deskripsi")}
                          </div>
                          <div class="mono" style="font-size:11.5px;color:var(--ink-muted);">
                            Bahasa: ${i(r.metadata.language||"—")} · Lisensi: ${i(r.metadata.license)} · Push: ${i(r.metadata.pushedAt||"—")}
                          </div>
                        </div>
                      `:""}
                `:`
                  <p style="margin:0;font-size:13.5px;color:var(--ink-secondary);">
                    Masukkan URL repository lalu klik <strong>Validasi Otomatis</strong> atau pilih salah satu tombol contoh untuk melihat cara penyaringan otomatis bekerja.
                  </p>
                `}
          </section>

          <section class="panel" aria-labelledby="community-log-title">
            <h2 id="community-log-title" class="panel-title">Log Pengajuan &amp; Laporan Lokal</h2>
            <p style="margin:0 0 12px;font-size:12.5px;color:var(--ink-muted);">
              Disimpan lokal di peramban Anda sebagai antrean kurasi dan referensi untuk dikirim ke repository proyek.
            </p>

            ${t.length===0&&n.length===0?'<div style="font-size:13px;color:var(--ink-secondary);">Belum ada pengajuan atau laporan data yang dicatat di sesi ini.</div>':`
                  <div style="display:flex;flex-direction:column;gap:8px;">
                    ${t.map(l=>`
                          <div style="padding:10px;border:1px solid var(--border-hairline);border-radius:var(--radius-sm);background:var(--bg-canvas);">
                            <div style="display:flex;justify-content:space-between;gap:8px;">
                              <strong class="mono" style="font-size:12.5px;">${i(l.repo)}</strong>
                              <span class="tag tag-apk">Pengajuan</span>
                            </div>
                            <div style="font-size:12.5px;color:var(--ink-secondary);margin-top:4px;">${i(l.summary)}</div>
                            <div class="mono" style="font-size:11px;color:var(--ink-muted);margin-top:4px;">Dicatat ${i(l.createdAt)}</div>
                          </div>
                        `).join("")}
                    ${n.map(l=>`
                          <div style="padding:10px;border:1px solid var(--border-hairline);border-radius:var(--radius-sm);background:var(--bg-canvas);">
                            <div style="display:flex;justify-content:space-between;gap:8px;">
                              <strong style="font-size:12.5px;">${i(l.appName||l.slug)}</strong>
                              <span class="tag" style="background:var(--status-slow-bg);color:var(--status-slow-fg);">Koreksi Data</span>
                            </div>
                            <div style="font-size:12.5px;color:var(--ink-primary);margin-top:3px;">${i(l.reason)}</div>
                            <div style="font-size:12px;color:var(--ink-secondary);margin-top:2px;">${i(l.notes)}</div>
                          </div>
                        `).join("")}
                  </div>
                `}
          </section>
        </div>
      </div>
    </div>
  `}const s={theme:Xa(),savedSlugs:sa(),drawerOpen:!1,directory:{scope:"curated",query:"",status:"all",channels:[],category:"all",license:"all",sizeBucket:"all",cleanPrivacyOnly:!1,sort:"health",viewMode:"ledger",page:1,mobileFiltersOpen:!1},detail:{slug:null,lightboxUrl:null,obtainiumMode:"url",reportOpen:!1,liveLoading:!1,liveError:null},submit:{repoInput:"",category:"utilitas",alternatives:"",summary:"",notes:"",validating:!1,validation:null}};function ze(){const t=(window.location.hash||"#/").replace(/^#/,"")||"/",r=(t.startsWith("/")?t:`/${t}`).split("/").filter(Boolean);return r.length===0?{name:"directory",params:{}}:r[0]==="app"&&r[1]?{name:"detail",params:{slug:decodeURIComponent(r[1])}}:r[0]==="koleksi"&&r[1]?{name:"collection-detail",params:{slug:decodeURIComponent(r[1])}}:r[0]==="koleksi"?{name:"collections",params:{}}:r[0]==="ajukan"?{name:"submit",params:{}}:{name:"directory",params:{}}}function $e(a){const t=document.querySelector('meta[name="description"]');let n="FOSS Tracker — Direktori & Pemantau Kesehatan Aplikasi Android Open-Source",r="Temukan aplikasi Android open-source yang relevan, jelas ketersediaan rilis APK-nya, dan masih aktif dirawat.";if(a.name==="detail"){const e=C(a.params.slug);e&&(n=`${e.name} (${e.latestVersion}) — Kesehatan & Unduh APK | FOSS Tracker`,r=`${e.tagline} Status: ${e.status}, ukuran APK ~${e.apkSizeMb} MB, lisensi ${e.license}.`)}else if(a.name==="collections")n="Koleksi Kurasi Tematik — FOSS Tracker",r="Daftar aplikasi Android open-source pilihan sesuai kebutuhan nyata lengkap dengan ekspor Obtainium.";else if(a.name==="collection-detail"){const e=E.find(o=>o.slug===a.params.slug);e&&(n=`${e.title} — Koleksi Kurasi | FOSS Tracker`,r=e.subtitle)}else a.name==="submit"&&(n="Ajukan Repository & Koreksi Data — FOSS Tracker",r="Ajukan aplikasi Android open-source baru dengan validasi otomatis untuk menyaring library/SDK.");document.title=n,t&&t.setAttribute("content",r)}function Ue(){const a=ya();return`
    <footer class="site-footer">
      <div class="container footer-inner">
        <div>
          <strong>FOSS Tracker</strong> — Direktori independen aplikasi Android <em>open-source</em>.
          Bebas pelacak, bebas iklan, dan bebas bias skor popularitas lama.
        </div>
        <div class="mono" style="font-size:12px;">
          Sinkron: ${i(G(Z()))} · ${a.totalCount} aplikasi (${a.sources.join(" + ")})
        </div>
      </div>
    </footer>
  `}function b({preserveSearchFocus:a=!1}={}){const t=document.getElementById("app");if(!t)return;const n=document.activeElement,r=a&&n&&n.id==="search-input",e=r?n.selectionStart:null,o=r?n.selectionEnd:null,l=ze();$e(l),l.name==="detail"&&s.detail.slug!==l.params.slug&&(s.detail.slug=l.params.slug,s.detail.lightboxUrl=null,s.detail.reportOpen=!1,s.detail.liveLoading=!1,s.detail.liveError=null);let u="",h="directory";if(l.name==="detail"){h="directory";const v=C(l.params.slug),A=v&&v.repo?ae(v.repo):null;u=Pe(l.params.slug,s.detail,s.savedSlugs,A)}else l.name==="collections"?(h="collections",u=Ae()):l.name==="collection-detail"?(h="collections",u=xe(l.params.slug,s.savedSlugs)):l.name==="submit"?(h="submit",u=De(s.submit,xa(),Da())):(h="directory",u=Se(s.directory,s.savedSlugs));const k=s.savedSlugs.map(v=>C(v)).filter(Boolean);if(t.innerHTML=`
    ${ne({routeName:h,savedCount:k.length,theme:s.theme})}
    <main>${u}</main>
    ${Ue()}
    ${re(k,s.drawerOpen)}
    ${se()}
  `,Ce(l),r){const v=document.getElementById("search-input");if(v&&(v.focus({preventScroll:!0}),e!==null&&o!==null))try{v.setSelectionRange(e,o)}catch{}}}function na(){s.directory.query="",s.directory.status="all",s.directory.channels=[],s.directory.category="all",s.directory.license="all",s.directory.sizeBucket="all",s.directory.cleanPrivacyOnly=!1,s.directory.sort="health",s.directory.page=1}function Ce(a){var n,r,e,o,l,u,h,k,v,A,z,x,D,m,d,S,$,j;(n=document.getElementById("theme-toggle-btn"))==null||n.addEventListener("click",()=>{s.theme=Aa(s.theme==="dark"?"light":"dark"),b()}),(r=document.getElementById("open-saved-drawer-btn"))==null||r.addEventListener("click",()=>{s.drawerOpen=!0,b()}),(e=document.getElementById("close-saved-drawer-btn"))==null||e.addEventListener("click",()=>{s.drawerOpen=!1,b()});const t=document.getElementById("saved-drawer-backdrop");if(t&&t.addEventListener("click",f=>{f.target===t&&(s.drawerOpen=!1,b())}),document.querySelectorAll("[data-remove-saved]").forEach(f=>{f.addEventListener("click",()=>{const c=f.getAttribute("data-remove-saved"),g=ga(c);s.savedSlugs=g.slugs,U("Dihapus dari Daftar Pilihan."),b()})}),(o=document.getElementById("drawer-download-obtainium-btn"))==null||o.addEventListener("click",()=>{const f=s.savedSlugs.map(g=>C(g)).filter(Boolean),c=ma(f);ca("foss-tracker-obtainium.json",c),U(`Mengunduh Obtainium JSON (${f.length} aplikasi).`)}),(l=document.getElementById("drawer-copy-markdown-btn"))==null||l.addEventListener("click",async()=>{const f=s.savedSlugs.map(c=>C(c)).filter(Boolean);await q(Wa(f,"Daftar Pilihan FOSS Tracker")),U("Daftar Markdown disalin ke papan klip.")}),(u=document.getElementById("drawer-copy-urls-btn"))==null||u.addEventListener("click",async()=>{const f=s.savedSlugs.map(c=>C(c)).filter(Boolean);await q(Ja(f)),U("Daftar URL repository disalin.")}),(h=document.getElementById("drawer-clear-all-btn"))==null||h.addEventListener("click",()=>{s.savedSlugs=oa([]),U("Daftar Pilihan dikosongkan."),b()}),document.querySelectorAll("[data-toggle-save]").forEach(f=>{f.addEventListener("click",()=>{const c=f.getAttribute("data-toggle-save"),g=C(c),y=ga(c);s.savedSlugs=y.slugs,U(y.saved?`${g?g.name:c} disimpan ke Daftar Pilihan.`:`${g?g.name:c} dihapus dari Daftar Pilihan.`),b()})}),document.querySelectorAll("[data-copy-obtainium]").forEach(f=>{f.addEventListener("click",async()=>{const c=f.getAttribute("data-copy-obtainium"),g=C(c);g&&(await q(K(g)),U(`URL repository ${g.name} disalin untuk Obtainium.`))})}),document.querySelectorAll("[data-copy-text]").forEach(f=>{f.addEventListener("click",async()=>{const c=f.getAttribute("data-copy-text")||"";await q(c),U("Berhasil disalin ke papan klip.")})}),a.name==="directory"){const f=document.getElementById("search-input");f&&f.addEventListener("input",c=>{s.directory.query=c.target.value,s.directory.page=1,b({preserveSearchFocus:!0})}),(k=document.getElementById("clear-search-btn"))==null||k.addEventListener("click",()=>{var c;s.directory.query="",s.directory.page=1,b(),(c=document.getElementById("search-input"))==null||c.focus()}),document.querySelectorAll("[data-quick-intent]").forEach(c=>{c.addEventListener("click",()=>{s.directory.query=c.getAttribute("data-quick-intent")||"",s.directory.page=1,b()})}),document.querySelectorAll("[data-scope]").forEach(c=>{c.addEventListener("click",()=>{s.directory.scope=c.getAttribute("data-scope")||"curated",s.directory.query="",s.directory.page=1,b()})}),(v=document.getElementById("mobile-filter-toggle-btn"))==null||v.addEventListener("click",()=>{s.directory.mobileFiltersOpen=!s.directory.mobileFiltersOpen,b()}),document.querySelectorAll("[data-filter-status]").forEach(c=>{c.addEventListener("click",()=>{s.directory.status=c.getAttribute("data-filter-status")||"all",s.directory.page=1,b()})}),document.querySelectorAll("[data-filter-channel]").forEach(c=>{c.addEventListener("change",()=>{const g=c.getAttribute("data-filter-channel"),y=new Set(s.directory.channels);c.checked?y.add(g):y.delete(g),s.directory.channels=Array.from(y),s.directory.page=1,b()})}),(A=document.getElementById("filter-clean-privacy"))==null||A.addEventListener("change",c=>{s.directory.cleanPrivacyOnly=!!c.target.checked,s.directory.page=1,b()}),document.querySelectorAll("[data-filter-category]").forEach(c=>{c.addEventListener("click",()=>{s.directory.category=c.getAttribute("data-filter-category")||"all",s.directory.page=1,b()})}),document.querySelectorAll("[data-filter-size]").forEach(c=>{c.addEventListener("click",()=>{s.directory.sizeBucket=c.getAttribute("data-filter-size")||"all",s.directory.page=1,b()})}),(z=document.getElementById("filter-license-select"))==null||z.addEventListener("change",c=>{s.directory.license=c.target.value,s.directory.page=1,b()}),(x=document.getElementById("sort-select"))==null||x.addEventListener("change",c=>{s.directory.sort=c.target.value,s.directory.page=1,b()}),(D=document.getElementById("view-mode-ledger"))==null||D.addEventListener("click",()=>{s.directory.viewMode="ledger",b()}),(m=document.getElementById("view-mode-grid"))==null||m.addEventListener("click",()=>{s.directory.viewMode="grid",b()}),document.querySelectorAll("[data-page-target]").forEach(c=>{c.addEventListener("click",()=>{const g=Number(c.getAttribute("data-page-target"))||1;s.directory.page=Math.max(1,g),window.scrollTo({top:0,behavior:"smooth"}),b()})}),document.querySelectorAll("[data-remove-chip]").forEach(c=>{c.addEventListener("click",()=>{const g=c.getAttribute("data-remove-chip");if(g==="query")s.directory.query="";else if(g==="status")s.directory.status="all";else if(g==="category")s.directory.category="all";else if(g==="sizeBucket")s.directory.sizeBucket="all";else if(g==="license")s.directory.license="all";else if(g==="cleanPrivacyOnly")s.directory.cleanPrivacyOnly=!1;else if(g&&g.startsWith("channel:")){const y=g.split(":")[1];s.directory.channels=s.directory.channels.filter(P=>P!==y)}s.directory.page=1,b()})}),document.querySelectorAll("[data-reset-filters]").forEach(c=>{c.addEventListener("click",()=>{na(),b()})})}if(a.name==="detail"){document.querySelectorAll("[data-open-lightbox]").forEach(y=>{y.addEventListener("click",()=>{s.detail.lightboxUrl=y.getAttribute("data-open-lightbox")||null,b()})}),(d=document.getElementById("close-lightbox-btn"))==null||d.addEventListener("click",()=>{s.detail.lightboxUrl=null,b()});const f=document.getElementById("screenshot-lightbox");f&&f.addEventListener("click",y=>{y.target===f&&(s.detail.lightboxUrl=null,b())}),document.querySelectorAll("[data-obtainium-mode]").forEach(y=>{y.addEventListener("click",()=>{s.detail.obtainiumMode=y.getAttribute("data-obtainium-mode")||"url",b()})}),document.querySelectorAll("[data-filter-from-detail]").forEach(y=>{y.addEventListener("click",()=>{na(),s.directory.category=y.getAttribute("data-filter-from-detail")||"all"})}),document.querySelectorAll("[data-search-alt]").forEach(y=>{y.addEventListener("click",()=>{na(),s.directory.query=y.getAttribute("data-search-alt")||"",window.location.hash="#/"})});const c=document.getElementById("verify-live-github-btn");c&&c.addEventListener("click",async()=>{const y=c.getAttribute("data-verify-repo");if(y){s.detail.liveLoading=!0,s.detail.liveError=null,b();try{const P=await Sa(y);P&&!P.notFound?(ee(y,P),U(`Metadata live ${y} berhasil diperbarui.`)):s.detail.liveError="Repository tidak ditemukan di GitHub API."}catch(P){s.detail.liveError=P.message==="RATE_LIMIT"?"Batas akses GitHub API publik penuh sementara. Menggunakan snapshot kurasi terakhir.":"Tidak dapat terhubung ke api.github.com dari peramban saat ini."}finally{s.detail.liveLoading=!1,b()}}}),(S=document.getElementById("toggle-report-form-btn"))==null||S.addEventListener("click",()=>{s.detail.reportOpen=!s.detail.reportOpen,b()});const g=document.getElementById("issue-report-form");g&&g.addEventListener("submit",y=>{var la,da;y.preventDefault();const P=g.getAttribute("data-report-slug"),M=C(P),w=((la=document.getElementById("report-reason"))==null?void 0:la.value)||"Koreksi data",R=((da=document.getElementById("report-notes"))==null?void 0:da.value)||"";Qa({slug:P,appName:M?M.name:P,reason:w,notes:R}),s.detail.reportOpen=!1,U("Laporan koreksi dicatat ke log lokal."),b()})}if(document.querySelectorAll("[data-save-collection]").forEach(f=>{f.addEventListener("click",()=>{const c=f.getAttribute("data-save-collection"),g=E.find(y=>y.slug===c);g&&(s.savedSlugs=Ya(g.appSlugs),U(`${g.appSlugs.length} aplikasi dari "${g.title}" disimpan ke Daftar Pilihan.`),b())})}),document.querySelectorAll("[data-export-collection]").forEach(f=>{f.addEventListener("click",()=>{const c=f.getAttribute("data-export-collection"),g=E.find(P=>P.slug===c);if(!g)return;const y=g.appSlugs.map(P=>C(P)).filter(Boolean);ca(`obtainium-${g.slug}.json`,ma(y)),U(`Mengunduh Obtainium JSON untuk "${g.title}".`)})}),a.name==="submit"){const f=document.getElementById("submit-repo-url"),c=document.getElementById("submit-category"),g=document.getElementById("submit-alternatives"),y=document.getElementById("submit-summary"),P=document.getElementById("submit-notes");f==null||f.addEventListener("input",w=>{s.submit.repoInput=w.target.value}),c==null||c.addEventListener("change",w=>{s.submit.category=w.target.value}),g==null||g.addEventListener("input",w=>{s.submit.alternatives=w.target.value}),y==null||y.addEventListener("input",w=>{s.submit.summary=w.target.value}),P==null||P.addEventListener("input",w=>{s.submit.notes=w.target.value});const M=async()=>{var R;s.submit.validating=!0,b();const w=await Ha(s.submit.repoInput,fa());s.submit.validating=!1,s.submit.validation=w,w.ok&&!s.submit.summary&&((R=w.metadata)!=null&&R.description)&&(s.submit.summary=w.metadata.description),b()};($=document.getElementById("run-validation-btn"))==null||$.addEventListener("click",M),document.querySelectorAll("[data-submit-preset]").forEach(w=>{w.addEventListener("click",()=>{const R=w.getAttribute("data-submit-preset")||"";s.submit.repoInput=R,R.includes("grayjay")?(s.submit.category="media",s.submit.alternatives="YouTube, Twitch, Kick",s.submit.summary="Pemutar video multi-platform bebas iklan dengan antrean dan langganan tersimpan di perangkat.",s.submit.notes="Rilis APK universal tersedia langsung di GitHub Releases."):(s.submit.alternatives="",s.submit.summary="",s.submit.notes=""),M()})}),(j=document.getElementById("submit-repo-form"))==null||j.addEventListener("submit",w=>{if(w.preventDefault(),!s.submit.validation||!s.submit.validation.ok){U("Validasi repository harus lolos sebelum disimpan.");return}Za({repo:s.submit.validation.repo,category:s.submit.category,alternatives:s.submit.alternatives,summary:s.submit.summary,notes:s.submit.notes}),U(`Pengajuan ${s.submit.validation.repo} berhasil dicatat.`),s.submit.repoInput="",s.submit.alternatives="",s.submit.summary="",s.submit.notes="",s.submit.validation=null,b()})}}document.addEventListener("keydown",a=>{if(a.key==="Escape"){if(s.detail.lightboxUrl){s.detail.lightboxUrl=null,b();return}if(s.drawerOpen){s.drawerOpen=!1,b();return}}if(a.key==="/"&&!a.ctrlKey&&!a.metaKey&&!a.altKey&&document.activeElement&&!["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName)){const t=document.getElementById("search-input");t&&(a.preventDefault(),t.focus())}});window.addEventListener("hashchange",()=>{s.drawerOpen=!1,s.detail.lightboxUrl=null,window.scrollTo({top:0,behavior:"instant"}),b()});Aa(s.theme);b();Ba(()=>{b({preserveSearchFocus:!0})});
