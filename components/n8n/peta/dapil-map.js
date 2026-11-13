/* eslint-disable */
// @ts-nocheck
// Peta Dapil 5 (MapLibre) — DIPINDAH APA ADANYA dari web N8N (js/app.js: initInteractiveMap
// + getLucideSvg). Perubahan: path data -> /geo/dapil5_boundaries.json, maplibregl dikirim
// sebagai parameter, dan fungsi mengembalikan pembersih (map.remove) untuk React.

function getLucideSvg(iconName, options = {}) {
  const size = options.size || 14;
  const strokeWidth = options.strokeWidth || 2.2;
  const className = options.className || '';
  const color = options.color || 'currentColor';

  if (typeof window !== 'undefined' && window.lucide) {
    const iconDef = window.lucide[iconName] || (window.lucide.icons && window.lucide.icons[iconName]);
    if (iconDef && window.lucide.createElement) {
      try {
        const el = window.lucide.createElement(iconDef);
        el.setAttribute('width', String(size));
        el.setAttribute('height', String(size));
        el.setAttribute('stroke-width', String(strokeWidth));
        el.setAttribute('stroke', color);
        if (className) el.setAttribute('class', className);
        return el.outerHTML;
      } catch (err) {
        console.warn('[Lucide] Error render icon:', iconName, err);
      }
    }
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" class="${className}"><circle cx="12" cy="12" r="10"/></svg>`;
}

export function initDapilMap(maplibregl) {
  const mapContainer = document.getElementById('real-dapil-map');
  const detailDisplay = document.getElementById('region-detail-display');
  const programCards = document.querySelectorAll('.program-card');
  const statusBadge = document.getElementById('osm-status-badge');
  const pillBtns = document.querySelectorAll('.mapcn-pill-btn');
  if (!mapContainer || !detailDisplay) return;

  if (typeof maplibregl === 'undefined') {
    mapContainer.innerHTML = '<div style="padding: 24px; color: var(--text-muted); font-family: var(--font-mono);">[SISTEM] Memuat modul MapLibre 3D WebGL...</div>';
    return;
  }

  const getIsLight = () => document.documentElement.getAttribute('data-theme') === 'light';

  // Tile source URLs (Esri Canvas Base & Labels)
  const darkTile = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}';
  const lightTile = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}';
  const darkRefTile = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}';
  const lightRefTile = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}';

  function buildMapStyle(isLight) {
    return {
      version: 8,
      sources: {
        'esri-base': {
          type: 'raster',
          tiles: [isLight ? lightTile : darkTile],
          tileSize: 256,
          maxzoom: 16,
          attribution: '&copy; Esri &mdash; OpenStreetMap'
        },
        'esri-labels': {
          type: 'raster',
          tiles: [isLight ? lightRefTile : darkRefTile],
          tileSize: 256,
          maxzoom: 16
        }
      },
      layers: [
        {
          id: 'esri-base-layer',
          type: 'raster',
          source: 'esri-base',
          minzoom: 0,
          maxzoom: 22
        },
        {
          id: 'esri-labels-layer',
          type: 'raster',
          source: 'esri-labels',
          minzoom: 0,
          maxzoom: 22,
          paint: {
            'raster-opacity': 0.85
          }
        }
      ]
    };
  }

  // 1. Inisialisasi Peta MapLibre 3D (Native WebGL dengan Pitch 45° Sinematik)
  const map = new maplibregl.Map({
    container: 'real-dapil-map',
    style: buildMapStyle(getIsLight()),
    center: [107.6025, -6.9360], // [lng, lat]
    zoom: 12.8,
    pitch: 48, // Sudut miring 3D kamera drone
    bearing: -12, // Sudut putar kompas awal
    maxPitch: 75,
    minZoom: 11,
    maxZoom: 18,
    scrollZoom: false,
    attributionControl: false
  });

  map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'top-right');
  map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right');

  window.baniMap = map;

  // Sinkronisasi saat tema terang/gelap berganti
  const themeBtn = document.querySelector('.theme-toggle-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      setTimeout(() => {
        const isLight = getIsLight();
        map.setStyle(buildMapStyle(isLight));
        map.once('style.load', () => {
          setupGeoJsonLayers();
        });
      }, 100);
    });
  }

  // 4. Data Statistik & Informasi Wilayah Dapil 5
  const regionData = {
    all: {
      name: 'SELURUH DAPIL KOTA BANDUNG 5',
      code: 'DAPIL-5-ALL',
      center: [107.6025, -6.9360],
      zoom: 12.8,
      pitch: 45,
      bearing: -10,
      suara: '8.827 Suara Sah',
      persenSuara: '100% Suara Terpilih',
      kelurahan: ['Bojongloa Kaler (5 Kel)', 'Astana Anyar (6 Kel)', 'Regol (6 Kel)'],
      highlights: [
        { label: 'BEASISWA PIP ADVOKASI', value: '4.632 Siswa', detail: 'SD (2.478), SMP (1.308), SMA/SMK (846) se-Dapil 5' },
        { label: 'BANTUAN BEDAH RUMAH', value: '26 Unit Rutilahu', detail: 'Realisasi stimulan perbaikan hunian prasejahtera' },
        { label: 'AMBULANS & SOSIAL', value: '893 Kasus Riil', detail: 'Pendampingan medis & respon darurat armada Bongsor 2026' },
        { label: 'PELATIHAN & PADAT KARYA', value: '655 Penerima Manfaat', detail: '360 alumni kejuruan kerja + 295 padat karya tunai' }
      ]
    },
    boler: {
      name: 'KECAMATAN BOJONGLOA KALER',
      code: 'DAPIL-5-BK',
      center: [107.5925, -6.9355],
      zoom: 14.3,
      pitch: 52,
      bearing: -15,
      suara: '8.197 Suara Sah',
      persenSuara: '92.9% dari Basis Suara',
      kelurahan: ['Babakan Asih', 'Babakan Tarogong', 'Jamika', 'Kopo', 'Suka Asih'],
      highlights: [
        { label: 'BEDAH RUMAH (RUTILAHU)', value: '26 Unit', detail: 'Suka Asih (10), Babakan Asih (9), Kopo (5), Babakan Tarogong (2)' },
        { label: 'BEASISWA PIP (SD-SMA)', value: '2.840+ Siswa', detail: 'Advokasi pendidikan tervalidasi di seluruh kelurahan' },
        { label: 'PADAT KARYA TUNAI', value: '295 Pekerja', detail: 'Drainase & paving gang Babakan Asih & Babakan Tarogong' },
        { label: 'POSKO ADVOKASI UTAMA', value: 'Bongsor Basecamp', detail: 'Layanan terpadu aduan warga & ambulans siaga 24 jam' }
      ]
    },
    astar: {
      name: 'KECAMATAN ASTANA ANYAR',
      code: 'DAPIL-5-AA',
      center: [107.6030, -6.9390],
      zoom: 14.3,
      pitch: 54,
      bearing: 15,
      suara: '415 Suara Sah',
      persenSuara: '4.7% dari Basis Suara',
      kelurahan: ['Cibadak', 'Karanganyar', 'Nyengseret', 'Panjunan', 'Pelindung Hewan', 'Karasak'],
      highlights: [
        { label: 'BEASISWA PIP (SD-SMA)', value: '980+ Siswa', detail: 'Fasilitasi beasiswa sekolah keluarga prasejahtera' },
        { label: 'PEMBINAAN WIRAUSAHA', value: 'TESPOIN Network', detail: 'Pelatihan teknisi ponsel & UMKM digital' },
        { label: 'BEASISWA KIP KULIAH', value: '5 Mahasiswa', detail: 'Rekomendasi jenjang sarjana perguruan tinggi mitra' },
        { label: 'ADUAN & PENGAWASAN', value: 'Komisi 4 DPRD', detail: 'Fasilitasi UHC, bansos daerah, dan kesehatan' }
      ]
    },
    regol: {
      name: 'KECAMATAN REGOL',
      code: 'DAPIL-5-RG',
      center: [107.6145, -6.9420],
      zoom: 14.2,
      pitch: 52,
      bearing: 28,
      suara: '215 Suara Sah',
      persenSuara: '2.4% dari Basis Suara',
      kelurahan: ['Ancol', 'Balonggede', 'Ciateul', 'Cigereleng', 'Ciseureuh', 'Pasirluyu'],
      highlights: [
        { label: 'BEASISWA PIP (SD-SMA)', value: '812+ Siswa', detail: 'Pendampingan administrasi beasiswa pendidikan' },
        { label: 'AMBULANS & RUJUKAN', value: 'Siaga Wilayah', detail: 'Mobilisasi antar-jemput pasien ke RS Sartika Asih, RS Muhammadiyah, & RSHS' },
        { label: 'PELATIHAN KERJA', value: 'Barista & Sablon', detail: 'Pengembangan keterampilan generasi muda Regol' },
        { label: 'BEASISWA KIP KULIAH', value: '4 Mahasiswa', detail: 'Advokasi kuliah gratis bagi keluarga berpenghasilan rendah' }
      ]
    }
  };

  let currentlySelectedRegion = 'all';
  let orbitAnimationFrame = null;
  let orbitTimeoutId = null;

  // Hentikan orbit rotasi otomatis jika user menggerakkan map secara manual
  function stopCameraOrbit() {
    if (orbitTimeoutId) {
      clearTimeout(orbitTimeoutId);
      orbitTimeoutId = null;
    }
    if (orbitAnimationFrame) {
      cancelAnimationFrame(orbitAnimationFrame);
      orbitAnimationFrame = null;
    }
  }

  ['mousedown', 'touchstart', 'wheel', 'dragstart'].forEach(evt => {
    mapContainer.addEventListener(evt, stopCameraOrbit);
  });

  // Kamera Orbit 3D Melingkar Sinematik Mengelilingi Titik Pin (Target Point 360 Orbit)
  function start3DCameraOrbit(centerLngLat, targetZoom = 15.5, targetPitch = 52, durationMs = 16000) {
    stopCameraOrbit();
    
    // 1. Terbang halus ke lokasi target dengan sudut kemiringan (pitch) 3D
    map.flyTo({
      center: centerLngLat,
      zoom: targetZoom,
      pitch: targetPitch,
      duration: 1100,
      essential: true
    });

    // 2. Mulai putaran orbit rotasi halus mengelilingi pin setelah kamera tiba
    orbitTimeoutId = setTimeout(() => {
      orbitTimeoutId = null;
      let startTime = null;
      const initialBearing = map.getBearing();

      function orbitStep(timestamp) {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        if (elapsed < durationMs) {
          // Kunci posisi center tetap persis pada titik pin selama rotasi
          map.setCenter(centerLngLat);
          const currentRotation = initialBearing + (elapsed / durationMs) * 360;
          map.setBearing(currentRotation % 360);
          orbitAnimationFrame = requestAnimationFrame(orbitStep);
        } else {
          stopCameraOrbit();
        }
      }

      orbitAnimationFrame = requestAnimationFrame(orbitStep);
    }, 1150);
  }

  // 7. Marker Pin Lokasi Riil Dapil 5 (Fasilitas Medis, Posko BANI, & Titik Publik)
  const pinDataList = [
    // POSKO & RUMAH ASPIRASI BANI MANTAP
    {
      group: 'posko',
      coords: [-6.9355, 107.5920],
      jenis: 'POSKO UTAMA',
      tag: 'PUSAT RELAWAN BANI MANTAP',
      nama: 'POSKO PUSAT BANI MANTAP & BASECAMP BONGSOR',
      keterangan: 'Pusat koordinasi advokasi warga, garasi armada ambulans gratis 24 jam, dan penyerahan berkas aspirasi Dapil 5.',
      icon: 'Home'
    },
    {
      group: 'posko',
      coords: [-6.9295, 107.5935],
      jenis: 'POSKO WILAYAH',
      tag: 'JARINGAN ASPIRASI AKAR RUMPUT',
      nama: 'POSKO BANI MANTAP // BABAKAN ASIH',
      keterangan: 'Jl. Babakan Asih, Kel. Babakan Asih. Pos koordinasi pendampingan bedah rumah (Rutilahu) dan pendaftaran bantuan pendidikan beasiswa PIP.',
      icon: 'Home'
    },
    {
      group: 'posko',
      coords: [-6.9335, 107.6040],
      jenis: 'POSKO SIMPUL',
      tag: 'KONSOLIDASI KOMUNITAS',
      nama: 'SIMPUL BANI MANTAP // TEGALLEGA - ASTANA ANYAR',
      keterangan: 'Titik temu relawan pemuda, pegiat UMKM TESPOIN, dan anggota Scooter Owners Group (SOG) Bandung Raya.',
      icon: 'Home'
    },

    // RUMAH SAKIT & FASILITAS KESEHATAN POPULER
    {
      group: 'hospitals',
      coords: [-6.9437, 107.5919],
      jenis: 'RUMAH SAKIT DAERAH',
      tag: 'RUJUKAN UTAMA KOTA BANDUNG',
      nama: 'RSUD BANDUNG KIWARI (RSKIA)',
      keterangan: 'Rumah sakit umum daerah milik Pemkot Bandung di Jl. Kopo. Mitra utama rujukan ambulans BANI untuk penanganan ibu, anak, dan kegawatdaruratan umum.',
      icon: 'Hospital'
    },
    {
      group: 'hospitals',
      coords: [-6.9392, 107.5942],
      jenis: 'RUMAH SAKIT',
      tag: 'FASILITAS RUJUKAN KOPO',
      nama: 'RS IMMANUEL BANDUNG',
      keterangan: 'Pusat rujukan IGD dan rawat jalan kontrol pasien warga Bojongloa Kaler yang didampingi relawan ambulans Bongsor.',
      icon: 'Hospital'
    },
    {
      group: 'hospitals',
      coords: [-6.9566, 107.6125],
      jenis: 'RUMAH SAKIT UMUM DAERAH',
      tag: 'KECAMATAN REGOL',
      nama: 'RS BHAYANGKARA SARTIKA ASIH BANDUNG',
      keterangan: 'Jl. Moh. Toha No. 369, Kel. Ciseureuh, Kec. Regol. Rumah sakit umum rujukan utama warga Regol dan Bandung Selatan dengan fasilitas IGD 24 jam & rawat inap lengkap.',
      icon: 'Hospital'
    },
    {
      group: 'hospitals',
      coords: [-6.9334, 107.6234],
      jenis: 'RUMAH SAKIT UMUM',
      tag: 'RUJUKAN KAWASAN TIMUR REGOL',
      nama: 'RS MUHAMMADIYAH BANDUNG',
      keterangan: 'Jl. K.H. Ahmad Dahlan No. 53 (perbatasan Regol & Lengkong). Fasilitas rujukan medis dan kontrol rawat jalan BPJS warga sekitar Regol.',
      icon: 'Hospital'
    },
    {
      group: 'hospitals',
      coords: [-6.8967, 107.5986],
      jenis: 'RUMAH SAKIT UMUM PUSAT',
      tag: 'RUJUKAN LANJUTAN PROVINSI',
      nama: 'RSUP DR. HASAN SADIKIN (RSHS)',
      keterangan: 'Rujukan tingkat lanjut spesialis yang difasilitasi advokasi ruang rawat inap & pembebasan administrasi Komisi 4 DPRD.',
      icon: 'Hospital'
    },
    // PUSKESMAS SE-DAPIL 5 LENGKAP
    {
      group: 'hospitals',
      coords: [-6.9287, 107.5952],
      jenis: 'PUSKESMAS',
      tag: 'BOJONGLOA KALER',
      nama: 'UPTD PUSKESMAS BABAKAN TAROGONG',
      keterangan: 'Jl. Babakan Tarogong No. 46, Kel. Babakan Asih. Titik fokus monitoring Komisi 4 DPRD untuk perbaikan fasilitas pelayanan kesehatan primer warga.',
      icon: 'Hospital'
    },
    {
      group: 'hospitals',
      coords: [-6.9227, 107.5915],
      jenis: 'PUSKESMAS',
      tag: 'BOJONGLOA KALER',
      nama: 'UPTD PUSKESMAS SUKAPAKIR',
      keterangan: 'Jl. Pagarsih Gg. Pa Oyon No. 27, Kel. Jamika. Layanan kesehatan ibu, anak, dan lansia warga padat penduduk.',
      icon: 'Hospital'
    },
    {
      group: 'hospitals',
      coords: [-6.9388, 107.5888],
      jenis: 'PUSKESMAS',
      tag: 'BOJONGLOA KALER',
      nama: 'UPTD PUSKESMAS CETARIP',
      keterangan: 'Komplek Cetarip, Jl. Cetarip Barat No. 3, Kel. Kopo. Pusat layanan kesehatan primer, pengawalan kepesertaan BPJS PBI dan UHC daerah.',
      icon: 'Hospital'
    },
    {
      group: 'hospitals',
      coords: [-6.9464, 107.5892],
      jenis: 'PUSKESMAS',
      tag: 'BOJONGLOA KALER',
      nama: 'UPTD PUSKESMAS KOPO',
      keterangan: 'Jl. Raya Kopo No. 369. Layanan berobat jalan gratis BPJS warga Kelurahan Kopo dan sekitarnya.',
      icon: 'Hospital'
    },
    {
      group: 'hospitals',
      coords: [-6.9228, 107.5938],
      jenis: 'PUSKESMAS',
      tag: 'ASTANA ANYAR',
      nama: 'UPTD PUSKESMAS PAGARSIH',
      keterangan: 'Jl. Pagarsih No. 129, Kel. Cibadak. Melayani warga Cibadak, Karanganyar, dan perbatasan Bojongloa Kaler.',
      icon: 'Hospital'
    },
    {
      group: 'hospitals',
      coords: [-6.9394, 107.6047],
      jenis: 'PUSKESMAS',
      tag: 'ASTANA ANYAR',
      nama: 'UPTD PUSKESMAS PELINDUNG HEWAN',
      keterangan: 'Jl. Pelindung Hewan No. 44, Kel. Pelindung Hewan. Pusat rawat jalan warga sekitar Tegallega.',
      icon: 'Hospital'
    },
    {
      group: 'hospitals',
      coords: [-6.9274, 107.6090],
      jenis: 'PUSKESMAS',
      tag: 'REGOL',
      nama: 'UPTD PUSKESMAS BALONGGEDE',
      keterangan: 'Jl. Balonggede No. 43, Kel. Balonggede. Melayani kesehatan warga pusat kota kecamatan Regol.',
      icon: 'Hospital'
    },
    {
      group: 'hospitals',
      coords: [-6.9360, 107.6110],
      jenis: 'PUSKESMAS',
      tag: 'REGOL',
      nama: 'UPTD PUSKESMAS MOH. RAMDHAN',
      keterangan: 'Jl. Moh. Ramdhan No. 108, Kel. Ciseureuh. Layanan faskes primer terpadu warga Ciseureuh dan Ciateul.',
      icon: 'Hospital'
    },
    {
      group: 'hospitals',
      coords: [-6.9577, 107.6227],
      jenis: 'PUSKESMAS',
      tag: 'REGOL',
      nama: 'UPTD PUSKESMAS PASIRLUYU',
      keterangan: 'Jl. Sukaati 1 No. 1, Kel. Pasirluyu. Titik faskes ramah lansia wilayah selatan Regol.',
      icon: 'Hospital'
    },

    // TITIK POPULER, KANTOR WILAYAH & SIMPUL WARGA
    {
      group: 'landmarks',
      coords: [-6.9332, 107.6045],
      jenis: 'LANDMARK DAPIL 5',
      tag: 'SIMPUL SEJARAH & WARGA',
      nama: 'MONUMEN BANDUNG LAUTAN API // TEGALLEGA',
      keterangan: 'Simpul historis pertemuan warga Astana Anyar & Regol, lokasi giat senam sehat, pasar UMKM, dan bakti sosial masyarakat.',
      icon: 'Landmark'
    },
    {
      group: 'landmarks',
      coords: [-6.9386, 107.5936],
      jenis: 'KANTOR PEMERINTAHAN',
      tag: 'KOORDINASI KECAMATAN',
      nama: 'KANTOR KECAMATAN BOJONGLOA KALER',
      keterangan: 'Jl. K.H. Wahid Hasyim (Jl. Kopo) No. 258, Kel. Suka Asih. Pusat koordinasi musrenbang, administrasi kependudukan, dan sinkronisasi data bansos warga Bojongloa Kaler.',
      icon: 'Landmark'
    },
    {
      group: 'landmarks',
      coords: [-6.9317, 107.5997],
      jenis: 'KANTOR PEMERINTAHAN',
      tag: 'KOORDINASI KECAMATAN',
      nama: 'KANTOR KECAMATAN ASTANA ANYAR',
      keterangan: 'Jl. Bojongloa No. 69, Kel. Panjunan. Kantor koordinasi program pemberdayaan masyarakat, penataan PKL, dan pemutakhiran data DTKS di Astana Anyar.',
      icon: 'Landmark'
    },
    {
      group: 'landmarks',
      coords: [-6.9381, 107.6125],
      jenis: 'KANTOR PEMERINTAHAN',
      tag: 'KOORDINASI KECAMATAN',
      nama: 'KANTOR KECAMATAN REGOL',
      keterangan: 'Jl. Denki No. 54, Kel. Ciseureuh. Sentra pelayanan masyarakat dan penyerapan aspirasi infrastruktur gang serta drainase wilayah Regol.',
      icon: 'Landmark'
    },
    {
      group: 'landmarks',
      coords: [-6.9348, 107.5925],
      jenis: 'PROGRAM PERUMAHAN',
      tag: 'ZONA BEDAH RUMAH',
      nama: 'KONSENTRASI 26 UNIT RUTILAHU',
      keterangan: 'Realisasi stimulan bedah rumah swadaya di Kelurahan Suka Asih (10 unit), Babakan Asih (9), Kopo (5), dan Babakan Tarogong (2).',
      icon: 'Building2'
    }
  ];

  let markersList = [];

  function renderPins() {
    markersList.forEach(m => m.remove());
    markersList = [];

    pinDataList.forEach(pin => {
      const iconSvg = getLucideSvg(pin.icon, { size: 14, strokeWidth: 2.2 });

      const el = document.createElement('div');
      el.className = 'mapcn-pin-wrapper';
      el.innerHTML = `
        <div class="mapcn-pin-teardrop ${pin.group}-teardrop" data-pin-type="${pin.group}">
          <div class="mapcn-pin-head">
            ${iconSvg}
          </div>
          <div class="mapcn-pin-tip"></div>
        </div>
      `;

      const headerIcon = getLucideSvg(pin.icon, { size: 13, strokeWidth: 2.2 });
      const popupHtml = `
        <div class="map-popup-inner">
          <div class="map-popup-header-row">
            <span class="map-popup-type-badge">
              ${headerIcon}
              ${pin.jenis}
            </span>
            <span class="map-popup-tag">${pin.tag}</span>
          </div>
          <div class="map-popup-title">${pin.nama}</div>
          <div class="map-popup-desc"><strong>KETERANGAN:</strong> ${pin.keterangan}</div>
        </div>
      `;

      const popup = new maplibregl.Popup({
        offset: [0, -36],
        closeButton: true,
        className: 'mapcn-3d-popup'
      }).setHTML(popupHtml);

      // Pin Marker Click -> 3D Camera Orbit ke Target Pin
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        
        // Elevate anim
        const teardrop = el.querySelector('.mapcn-pin-teardrop');
        if (teardrop) {
          teardrop.classList.remove('pin-3d-active');
          void teardrop.offsetWidth;
          teardrop.classList.add('pin-3d-active');
        }

        // Lakukan 3D Camera Orbit mengelilingi pin [lng, lat] (zoom aman 15.5 tanpa blank)
        const targetLngLat = [pin.coords[1], pin.coords[0]];
        start3DCameraOrbit(targetLngLat, 15.5, 52, 16000);
        maplibreMarker.togglePopup();
      });

      const maplibreMarker = new maplibregl.Marker({
        element: el,
        anchor: 'bottom'
      })
        .setLngLat([pin.coords[1], pin.coords[0]])
        .setPopup(popup)
        .addTo(map);

      markersList.push(maplibreMarker);
    });
  }

  // Label Wilayah Badge di Tengah Poligon
  let districtBadgeMarkers = [];

  function renderDistrictBadges() {
    districtBadgeMarkers.forEach(m => m.remove());
    districtBadgeMarkers = [];

    const districtLabelCoords = {
      boler: [107.5895, -6.9285],
      astar: [107.6030, -6.9420],
      regol: [107.6140, -6.9380]
    };

    Object.keys(districtLabelCoords).forEach(key => {
      const coords = districtLabelCoords[key];
      const nameText = regionData[key].name.replace('KECAMATAN ', '');
      const iconSvg = getLucideSvg('MapPin', { size: 12, strokeWidth: 2.4 });

      const el = document.createElement('div');
      el.className = 'mapcn-polygon-label-wrap';
      el.innerHTML = `
        <div class="mapcn-polygon-label-badge" data-label-region="${key}">
          <span class="district-pin-dot"></span>
          ${iconSvg}
          <span>${nameText}</span>
        </div>
      `;

      el.addEventListener('click', (e) => {
        e.stopPropagation();
        selectRegion(key);
      });

      const badgeMarker = new maplibregl.Marker({
        element: el,
        anchor: 'center'
      })
        .setLngLat(coords)
        .addTo(map);

      districtBadgeMarkers.push({ key, marker: badgeMarker, el });
    });
  }

  // Setup GeoJSON Poligon Batas Wilayah
  let boundariesGeoJson = null;

  async function loadBoundariesData() {
    try {
      const res = await fetch('/geo/dapil5_boundaries.json');
      if (res.ok) {
        const data = await res.json();
        boundariesGeoJson = {
          type: 'FeatureCollection',
          features: [
            {
              type: 'Feature',
              id: 'boler',
              properties: { region: 'boler', name: 'Bojongloa Kaler' },
              geometry: data.boler
            },
            {
              type: 'Feature',
              id: 'astar',
              properties: { region: 'astar', name: 'Astana Anyar' },
              geometry: data.astar
            },
            {
              type: 'Feature',
              id: 'regol',
              properties: { region: 'regol', name: 'Regol' },
              geometry: data.regol
            }
          ]
        };
        if (statusBadge) {
          statusBadge.textContent = 'WILAYAH DAPIL 5 // AKTIF 3D';
          statusBadge.className = 'tag-badge badge-neon';
        }
        setupGeoJsonLayers();
      }
    } catch (e) {
      console.warn('Gagal memuat batas wilayah GeoJSON:', e);
    }
  }

  function setupGeoJsonLayers() {
    if (!boundariesGeoJson || !map.isStyleLoaded()) return;

    if (map.getSource('dapil5-boundaries')) {
      map.getSource('dapil5-boundaries').setData(boundariesGeoJson);
      return;
    }

    map.addSource('dapil5-boundaries', {
      type: 'geojson',
      data: boundariesGeoJson
    });

    // Layer Fill Emerald
    map.addLayer({
      id: 'dapil5-fill',
      type: 'fill',
      source: 'dapil5-boundaries',
      paint: {
        'fill-color': '#059669',
        'fill-opacity': [
          'case',
          ['==', ['get', 'region'], currentlySelectedRegion],
          0.32,
          ['==', currentlySelectedRegion, 'all'],
          0.14,
          0.04
        ]
      }
    });

    // Layer Outline Emerald Glow
    map.addLayer({
      id: 'dapil5-line',
      type: 'line',
      source: 'dapil5-boundaries',
      paint: {
        'line-color': [
          'case',
          ['==', ['get', 'region'], currentlySelectedRegion],
          '#10b981',
          '#059669'
        ],
        'line-width': [
          'case',
          ['==', ['get', 'region'], currentlySelectedRegion],
          3.5,
          1.8
        ],
        'line-opacity': 0.95
      }
    });

    // Interaktivitas Klik Poligon
    map.on('click', 'dapil5-fill', (e) => {
      if (e.features && e.features[0]) {
        const regionKey = e.features[0].properties.region;
        selectRegion(regionKey);
      }
    });

    map.on('mouseenter', 'dapil5-fill', () => {
      map.getCanvas().style.cursor = 'pointer';
    });
    map.on('mouseleave', 'dapil5-fill', () => {
      map.getCanvas().style.cursor = '';
    });
  }

  function updatePolygonStyles(targetKey) {
    if (!map.getLayer('dapil5-fill') || !map.getLayer('dapil5-line')) return;

    map.setPaintProperty('dapil5-fill', 'fill-opacity', [
      'case',
      ['==', ['get', 'region'], targetKey],
      0.35,
      ['==', targetKey, 'all'],
      0.14,
      0.03
    ]);

    map.setPaintProperty('dapil5-line', 'line-width', [
      'case',
      ['==', ['get', 'region'], targetKey],
      3.8,
      1.8
    ]);

    map.setPaintProperty('dapil5-line', 'line-color', [
      'case',
      ['==', ['get', 'region'], targetKey],
      '#10b981',
      '#059669'
    ]);
  }

  // 8. Logika Interaksi Seleksi Wilayah (Pill / Klik Poligon / Reset)
  function selectRegion(regionKey, animate = true) {
    currentlySelectedRegion = regionKey;
    const data = regionData[regionKey] || regionData['all'];

    // Update state tombol pill
    pillBtns.forEach(btn => {
      if (btn.getAttribute('data-region') === regionKey) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    updatePolygonStyles(regionKey);

    // Update District Badge Active / Dimmed
    districtBadgeMarkers.forEach(item => {
      const badge = item.el.querySelector('.mapcn-polygon-label-badge');
      if (!badge) return;
      if (regionKey === 'all') {
        badge.classList.remove('active-selected', 'dimmed');
      } else if (item.key === regionKey) {
        badge.classList.add('active-selected');
        badge.classList.remove('dimmed');
      } else {
        badge.classList.remove('active-selected');
        badge.classList.add('dimmed');
      }
    });

    // Camera Glide ke Wilayah Terpilih (Tanpa Orbit — Orbit hanya khusus untuk Pin Marker)
    if (animate) {
      stopCameraOrbit();
      map.flyTo({
        center: data.center,
        zoom: data.zoom,
        pitch: data.pitch,
        bearing: data.bearing !== undefined ? data.bearing : 0,
        duration: 1100,
        essential: true
      });
    }

    // Render Panel Rincian Wilayah
    detailDisplay.innerHTML = `
      <div>
        <div class="mapcn-detail-header">
          <div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="tag-badge badge-neon">${data.code}</span>
              <span style="font-family: var(--font-mono); font-size: 11px; color: var(--text-muted); text-transform: uppercase;">BASIS ADVOKASI TERVERIFIKASI</span>
            </div>
            <h4 class="mapcn-district-name">${data.name}</h4>
            <div class="mapcn-district-sub">
              <strong>Cakupan Kelurahan:</strong> ${data.kelurahan.join(', ')}
            </div>
          </div>
        </div>

        <div class="mapcn-metrics-grid">
          ${data.highlights.map(item => `
            <div class="mapcn-metric-tile">
              <span class="mapcn-metric-label">${item.label}</span>
              <span class="mapcn-metric-value">${item.value}</span>
              <span class="mapcn-metric-detail">${item.detail}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="mapcn-detail-footer">
        <span>STATUS: AKTIF // DIKAWAL KOMISI 4</span>
        <span style="color: var(--accent-neon); font-weight: 700;">H. SONI DANISWARA, S.E.</span>
      </div>
    `;

    // Dual-Sync Kartu Program
    programCards.forEach(card => {
      const cardRegions = card.getAttribute('data-regions');
      if (!cardRegions || regionKey === 'all') {
        card.style.opacity = '1';
        card.style.borderColor = 'var(--border-color)';
      } else if (cardRegions.includes(regionKey)) {
        card.style.opacity = '1';
        card.style.borderColor = 'var(--accent-neon)';
      } else {
        card.style.opacity = '0.35';
        card.style.borderColor = 'var(--border-color)';
      }
    });
  }

  window.selectBaniRegion = selectRegion;

  // Klik Area Kosong Peta -> Reset Tampilan ke Seluruh Wilayah
  map.on('click', (e) => {
    // Cek apakah klik mengenai fitur poligon
    const bbox = [[e.point.x - 3, e.point.y - 3], [e.point.x + 3, e.point.y + 3]];
    const features = map.queryRenderedFeatures(bbox, { layers: ['dapil5-fill'] });
    if (features.length === 0) {
      selectRegion('all');
    }
  });

  // Event Listener Tombol Pill
  pillBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const regionKey = btn.getAttribute('data-region');
      if (regionKey) selectRegion(regionKey);
    });
  });

  // Render Pins & GeoJSON saat Style Map Siap
  map.on('load', () => {
    loadBoundariesData();
    renderPins();
    renderDistrictBadges();
    selectRegion('all', false);
    if (window.lucide && window.lucide.createIcons) {
      window.lucide.createIcons();
    }
  });

  return () => {
    try { map.remove(); } catch (e) { /* abaikan */ }
    if (window.baniMap === map) window.baniMap = undefined;
  };
}
