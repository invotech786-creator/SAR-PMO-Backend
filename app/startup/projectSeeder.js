
import Evidence from '../models/Evidence.js';
import EvidenceCategory from '../models/EvidenceCategory.js';
import EvidenceReview from '../models/EvidenceReview.js';
import EvidenceReviewAttachment from '../models/EvidenceReviewAttachment.js';
import EvidenceReviewCheck from '../models/EvidenceReviewCheck.js';
import EvidenceReviewNote from '../models/EvidenceReviewNote.js';
import EvidenceStatusLog from '../models/EvidenceStatusLog.js';
import Meeting from '../models/Meeting.js';
import MeetingProcess from '../models/MeetingProcess.js';
import Project from '../models/Project.js';

// Seed document categories
export const seedProjects = async () => {
    try {
        let defaultProject = await Project.findOne();
        
        if (!defaultProject) {
            defaultProject = await Project.create({
                nameAr: 'المشروع الافتراضي',
                nameEn: 'Default Project',
                projectNo: 1,
                consultantNameAr: 'المستشار الافتراضي',
                consultantNameEn: 'Default Consultant',
                startDate: new Date(),
                endDate: new Date(),
                plannedCompletionRate: null,
                actualCompletionRate: null,
                projectStatus: 0,
                expenseRate: 0,
                isActive: true,
                createdBy: null,
                modifiedBy: null,
                isDeleted: false
            });
            console.log('Default project seeded successfully');
        }

        // Migrate existing records
        await migrateExistingRecords(defaultProject._id);
        
    } catch (error) {
        console.error('Error seeding default project:', error);
    }
};

// Function to migrate existing records without projectId
const migrateExistingRecords = async (defaultProjectId) => {
    try {
        console.log('Starting migration of existing records...');
        
        // List of models that need projectId - update this array with your actual models
        const modelsToMigrate = [
            { model: Evidence, name: 'Evidence' },
            { model: EvidenceReview, name: 'EvidenceReview' },
            { model: EvidenceCategory, name: 'EvidenceCategory' },
            { model: EvidenceReviewAttachment, name: 'EvidenceReviewAttachment' },
            { model: EvidenceReviewCheck, name: 'EvidenceReviewCheck' },
            { model: EvidenceReviewNote, name: 'EvidenceReviewNote' },
            { model: EvidenceStatusLog, name: 'EvidenceStatusLog' },
            { model: Meeting, name: 'Meeting' },
            { model: MeetingProcess, name: 'MeetingProcess' }
        ];

        let totalUpdated = 0;

        for (const { model, name } of modelsToMigrate) {
            try {
                if (!model.schema.paths.projectId) {
                    console.log(`⚠️  Skipping ${name} - no projectId field in schema`);
                    continue;
                }

                // Update documents that don't have projectId or have null/undefined projectId
                const result = await model.updateMany(
                    { 
                        $or: [
                            { projectId: { $exists: false } },
                            { projectId: null },
                            { projectId: undefined }
                        ]
                    },
                    { 
                        $set: { projectId: defaultProjectId } 
                    }
                );

                if (result.modifiedCount > 0) {
                    console.log(`✅ Updated ${result.modifiedCount} records in ${name} collection`);
                    totalUpdated += result.modifiedCount;
                } else {
                    console.log(`ℹ️  No records to update in ${name} collection`);
                }

            } catch (modelError) {
                console.error(`❌ Error updating ${name} collection:`, modelError.message);
            }
        }

        if (totalUpdated > 0) {
            console.log(`🎉 Migration completed! Total records updated: ${totalUpdated}`);
        } else {
            console.log('ℹ️  No records needed migration');
        }

    } catch (error) {
        console.error('❌ Error during migration:', error);
    }
};