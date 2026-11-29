-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "Penerima" (
    "id" TEXT NOT NULL,
    "nikHash" TEXT NOT NULL,
    "nisnHash" TEXT,
    "namaNormalized" TEXT NOT NULL,
    "jk" TEXT NOT NULL,
    "kecamatan" TEXT NOT NULL,
    "kelurahan" TEXT NOT NULL,
    "program" TEXT NOT NULL,
    "tahun" INTEGER NOT NULL,
    "skNomor" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Penerima_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BongsorLaporan" (
    "id" TEXT NOT NULL,
    "tanggal" TIMESTAMP(3) NOT NULL,
    "namaPasien" TEXT NOT NULL,
    "jk" TEXT NOT NULL,
    "usia" INTEGER,
    "alamat" TEXT NOT NULL,
    "kecamatan" TEXT NOT NULL,
    "kelurahan" TEXT NOT NULL,
    "sakit" TEXT NOT NULL,
    "jknJenis" TEXT NOT NULL,
    "tujuan" TEXT NOT NULL,
    "kendaraan" TEXT NOT NULL,
    "tim" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "BongsorLaporan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Aspirasi" (
    "id" TEXT NOT NULL,
    "trackingId" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "kontak" TEXT NOT NULL,
    "kecamatan" TEXT NOT NULL DEFAULT '',
    "kelurahan" TEXT NOT NULL DEFAULT '',
    "kategori" TEXT NOT NULL,
    "pesan" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'Masuk',
    "catatanAdmin" TEXT NOT NULL DEFAULT '',
    "riwayat" JSONB NOT NULL DEFAULT '[]',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Aspirasi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DataBantuan" (
    "id" TEXT NOT NULL,
    "kategori" TEXT NOT NULL,
    "sumberId" TEXT NOT NULL,
    "nikToken" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "nikMasked" TEXT NOT NULL,
    "institusi" TEXT,
    "detail" TEXT,
    "kelurahan" TEXT,
    "rw" TEXT,
    "status" TEXT,
    "tahap" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DataBantuan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Berita" (
    "id" TEXT NOT NULL,
    "tanggal" TIMESTAMP(3) NOT NULL,
    "data" JSONB NOT NULL,
    "disembunyikan" BOOLEAN NOT NULL DEFAULT false,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Berita_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Kabar" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "published" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Kabar_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Penerima_nikHash_key" ON "Penerima"("nikHash");

-- CreateIndex
CREATE INDEX "Penerima_kecamatan_kelurahan_program_tahun_idx" ON "Penerima"("kecamatan", "kelurahan", "program", "tahun");

-- CreateIndex
CREATE UNIQUE INDEX "Aspirasi_trackingId_key" ON "Aspirasi"("trackingId");

-- CreateIndex
CREATE INDEX "Aspirasi_status_createdAt_idx" ON "Aspirasi"("status", "createdAt");

-- CreateIndex
CREATE INDEX "DataBantuan_nikToken_idx" ON "DataBantuan"("nikToken");

-- CreateIndex
CREATE UNIQUE INDEX "DataBantuan_kategori_sumberId_key" ON "DataBantuan"("kategori", "sumberId");

-- CreateIndex
CREATE INDEX "Berita_tanggal_idx" ON "Berita"("tanggal");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Kabar_slug_key" ON "Kabar"("slug");

