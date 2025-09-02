import Company from '../models/Company.js';

const companyData = [
    {
        nameAr: 'الشركة الأولى',
        nameEn: 'Company 1',
        phone: '+966501111111',
        email: 'contact@company1.com',
        address: 'Test Address 1',
        address_ar: 'العنوان التجريبي الأول',
        isActive: true
    },
    {
        nameAr: 'الشركة الثانية',
        nameEn: 'Company 2',
        phone: '+966502222222',
        email: 'contact@company2.com',
        address: 'Test Address 2',
        address_ar: 'العنوان التجريبي الثاني',
        isActive: true
    },
    {
        nameAr: 'الشركة الثالثة',
        nameEn: 'Company 3',
        phone: '+966503333333',
        email: 'contact@company3.com',
        address: 'Test Address 3',
        address_ar: 'العنوان التجريبي الثالث',
        isActive: true
    },
    {
        nameAr: 'الشركة الرابعة',
        nameEn: 'Company 4',
        phone: '+966504444444',
        email: 'contact@company4.com',
        address: 'Test Address 4',
        address_ar: 'العنوان التجريبي الرابع',
        isActive: true
    },
    {
        nameAr: 'الشركة الخامسة',
        nameEn: 'Company 5',
        phone: '+966505555555',
        email: 'contact@company5.com',
        address: 'Test Address 5',
        address_ar: 'العنوان التجريبي الخامس',
        isActive: true
    }
];

export const seedCompanies = async () => {
    try {
        const existingCount = await Company.countDocuments();
        if (existingCount === 0) {
            await Company.insertMany(companyData);
            console.log(`Successfully seeded ${companyData.length} companies`);
        } else {
            console.log('Companies already exist, skipping seeding');
        }
    } catch (error) {
        console.error('Error seeding companies:', error);
    }
};