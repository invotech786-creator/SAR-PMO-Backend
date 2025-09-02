import JobTitle from '../models/JobTitle.js';

const jobTitleData = [
    {
        nameAr: 'منصب وظيفي 1',
        nameEn: 'Job Title 1',
        isActive: true
    },
    {
        nameAr: 'منصب وظيفي 2',
        nameEn: 'Job Title 2',
        isActive: true
    },
    {
        nameAr: 'منصب وظيفي 3',
        nameEn: 'Job Title 3',
        isActive: true
    },
    {
        nameAr: 'منصب وظيفي 4',
        nameEn: 'Job Title 4',
        isActive: true
    },
    {
        nameAr: 'منصب وظيفي 5',
        nameEn: 'Job Title 5',
        isActive: true
    }
];

export const seedJobTitles = async () => {
    try {
        const existingCount = await JobTitle.countDocuments();
        if (existingCount === 0) {
            await JobTitle.insertMany(jobTitleData);
            console.log(`Successfully seeded ${jobTitleData.length} job titles`);
        } else {
            console.log('Job titles already exist, skipping seeding');
        }
    } catch (error) {
        console.error('Error seeding job titles:', error);
    }
};