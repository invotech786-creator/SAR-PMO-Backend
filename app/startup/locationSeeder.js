import Location from '../models/Location.js';

const locationData = [
    {
        nameAr: 'الرياض',
        nameEn: 'Riyadh',
        isActive: true
    },
    {
        nameAr: 'جدة',
        nameEn: 'Jeddah',
        isActive: true
    },
    {
        nameAr: 'الدمام',
        nameEn: 'Dammam',
        isActive: true
    },
    {
        nameAr: 'مكة المكرمة',
        nameEn: 'Makkah',
        isActive: true
    },
    {
        nameAr: 'المدينة المنورة',
        nameEn: 'Madinah',
        isActive: true
    },
    {
        nameAr: 'الطائف',
        nameEn: 'Taif',
        isActive: true
    },
    {
        nameAr: 'بريدة',
        nameEn: 'Buraidah',
        isActive: true
    },
    {
        nameAr: 'تبوك',
        nameEn: 'Tabuk',
        isActive: true
    },
    {
        nameAr: 'حائل',
        nameEn: 'Hail',
        isActive: true
    },
    {
        nameAr: 'الخبر',
        nameEn: 'Khobar',
        isActive: true
    },
    {
        nameAr: 'أبها',
        nameEn: 'Abha',
        isActive: true
    },
    {
        nameAr: 'يانبع',
        nameEn: 'Yanbu',
        isActive: true
    },
    {
        nameAr: 'خميس مشيط',
        nameEn: 'Khamis Mushait',
        isActive: true
    },
    {
        nameAr: 'النماص',
        nameEn: 'Namas',
        isActive: true
    },
    {
        nameAr: 'جازان',
        nameEn: 'Jazan',
        isActive: true
    }
];

export const seedLocations = async () => {
    try {
        const existingCount = await Location.countDocuments();
        if (existingCount === 0) {
            await Location.insertMany(locationData);
            console.log(`Successfully seeded ${locationData.length} locations`);
        } else {
            console.log('Locations already exist, skipping seeding');
        }
    } catch (error) {
        console.error('Error seeding locations:', error);
    }
};