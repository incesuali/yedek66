#!/usr/bin/env node

const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');

const prisma = new PrismaClient();

async function migrateJsonToPostgres() {
  try {
    console.log('🚀 JSON verilerini PostgreSQL\'e taşıma başlıyor...');

    // JSON dosyasını oku
    const jsonPath = path.join(process.cwd(), 'data', 'users.json');
    const jsonData = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

    console.log(`📊 ${jsonData.length} kullanıcı bulundu`);

    // Her kullanıcıyı PostgreSQL'e ekle
    for (const user of jsonData) {
      try {
        // Eksik alanları kontrol et ve düzelt
        const userData = {
          firstName: user.firstName || 'Unknown',
          lastName: user.lastName || 'Unknown',
          email: user.email || `user${Date.now()}@gurbet.biz`,
          password: '$2a$10$dummy.hash.for.migration', // Geçici şifre
          countryCode: user.countryCode || null,
          phone: user.phone || null,
          birthDay: user.birthDay || null,
          birthMonth: user.birthMonth || null,
          birthYear: user.birthYear || null,
          gender: user.gender || null,
          identityNumber: user.identityNumber || null,
          isForeigner: user.isForeigner || false,
          emailVerified: null,
          image: null,
          createdAt: user.createdAt ? new Date(user.createdAt) : new Date(),
          updatedAt: user.updatedAt ? new Date(user.updatedAt) : new Date(),
          lastLoginAt: user.lastLoginAt ? new Date(user.lastLoginAt) : null,
          status: user.status || 'active',
          role: 'user',
          canDelete: true
        };

        // Kullanıcıyı oluştur
        const createdUser = await prisma.user.create({
          data: userData
        });

        console.log(`✅ Kullanıcı oluşturuldu: ${createdUser.firstName} ${createdUser.lastName} (${createdUser.email})`);
      } catch (error) {
        console.error(`❌ Kullanıcı oluşturulamadı: ${user.firstName} ${user.lastName}`, error);
      }
    }

    console.log('🎉 Migration tamamlandı!');
    
    // JSON dosyasını yedekle
    const backupPath = path.join(process.cwd(), 'data', 'users.json.backup');
    fs.copyFileSync(jsonPath, backupPath);
    console.log(`📁 JSON dosyası yedeklendi: ${backupPath}`);

  } catch (error) {
    console.error('❌ Migration hatası:', error);
  } finally {
    await prisma.$disconnect();
  }
}

// Script'i çalıştır
migrateJsonToPostgres();
