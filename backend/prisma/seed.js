const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('123456', 10);

  await prisma.product.deleteMany();
  await prisma.list.deleteMany();
  await prisma.need.deleteMany();
  await prisma.user.deleteMany();

  const users = await prisma.$transaction([
    prisma.user.create({
      data: {
        name: 'Burak Yilmaz',
        email: 'burak@needsapp.com',
        passwordHash,
        role: 'ADMIN'
      }
    }),
    prisma.user.create({
      data: {
        name: 'Ayse Demir',
        email: 'ayse@needsapp.com',
        passwordHash,
        role: 'MANAGER'
      }
    }),
    prisma.user.create({
      data: {
        name: 'Can Kaya',
        email: 'can@needsapp.com',
        passwordHash,
        role: 'USER'
      }
    })
  ]);

  const [admin, manager, member] = users;

  const listSeeds = [
    { name: 'Haftalik Market Alisverisi', description: 'Mutfak temel gida ve temizlik malzemeleri' },
    { name: 'Ofis Kirtasiye Eksikleri', description: 'Toplanti odasi ve masalar icin sarf malzeme' },
    { name: 'Ev Bakim Listesi', description: 'Aylik ev bakim ve tamirat urunleri' },
    { name: 'Arac Uzun Yol Hazirligi', description: 'Yola cikmadan alinmasi gereken ekipmanlar' },
    { name: 'Bebek Ihtiyaclari', description: 'Aylik bebek bakim urun listesi' },
    { name: 'Kislik Erzak Hazirligi', description: 'Kis sezonu icin depolanacak urunler' },
    { name: 'Bahce Duzenleme Alislverisi', description: 'Bahce bakimi icin ekipman ve tohumlar' },
    { name: 'Kamp Hazirlik Listesi', description: 'Hafta sonu kampi icin ihtiyaclar' },
    { name: 'Temel Ilk Yardim Cantasi', description: 'Ev ve arac icin ilk yardim urunleri' },
    { name: 'Okul Donemi Baslangic', description: 'Egitim donemi oncesi alinacaklar' },
    { name: 'Spor Cantasi Eksikleri', description: 'Salon antrenman malzemeleri' },
    { name: 'Kafe Acilis Hazirligi', description: 'Acilis gunu mutfak ve servis urunleri' }
  ];

  const productSeeds = [
    ['Domates', 'Pirinç 2kg', 'Zeytinyagi 1L', 'Bulasik Deterjani'],
    ['A4 Kagit', 'Mavi Tukenmez Kalem', 'Post-it Not Kagidi', 'Dosya Klasoru'],
    ['Ampul 9W', 'Camasir Suyu', 'Mikrofiber Bez', 'Musluk Contasi'],
    ['Cam Suyu', 'Stepne Tamir Spreyi', 'Telefon Tutucu', 'USB Sarj Kablosu'],
    ['Bebek Bezi', 'Islak Mendil', 'Pisik Kremi', 'Mama Kasigi'],
    ['Kirmizi Mercimek', 'Kuru Fasulye', 'Makarna', 'Aycicek Yagi'],
    ['Cim Tohumu', 'Budama Makasi', 'Bahce Eldiveni', 'Sulama Hortumu'],
    ['Kamp Lambasi', 'Termal Uyku Tulumu', 'Tup Gaz', 'Kamp Sandalyesi'],
    ['Sargi Bezi', 'Yara Bandi', 'Antiseptik Sprey', 'Agri Kesici'],
    ['Defter 100 Yaprak', 'Kalemtras', 'Resim Defteri', 'Silgi'],
    ['Suluk', 'Havlu', 'Protein Bar', 'Direnc Bandi'],
    ['Tek Kullanim Bardak', 'Filtre Kahve', 'Kagit Pecete', 'Poset Cayi']
  ];

  for (let index = 0; index < listSeeds.length; index += 1) {
    const owner = [admin, manager, member][index % 3];
    const createdAt = new Date(Date.now() - index * 1000 * 60 * 90);
    const list = await prisma.list.create({
      data: {
        name: listSeeds[index].name,
        description: listSeeds[index].description,
        createdById: owner.id,
        createdAt
      }
    });

    const products = productSeeds[index].map((productName, productIndex) => {
      const done = productIndex < ((index % 4) + 1);
      const checker = done ? [admin, manager, member][(index + productIndex) % 3] : null;
      return {
        name: productName,
        listId: list.id,
        isDone: done,
        checkedById: checker ? checker.id : null,
        createdAt: new Date(createdAt.getTime() + (productIndex + 1) * 1000 * 60 * 5)
      };
    });

    await prisma.product.createMany({ data: products });

    const doneCount = products.filter((product) => product.isDone).length;
    await prisma.list.update({
      where: { id: list.id },
      data: { isCompleted: doneCount === products.length }
    });
  }

  console.log('Seed tamamlandi. 3 kullanici ve 12 liste olusturuldu.');
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
