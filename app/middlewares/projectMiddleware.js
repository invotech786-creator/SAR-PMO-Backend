import { AsyncLocalStorage } from 'async_hooks';
import mongoose from 'mongoose';
import Project from '../models/Project.js';

const asyncLocalStorage = new AsyncLocalStorage();

const projectCache = new Map();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

const contextStorage = new Map();

export const captureProjectId = async (req, res, next) => {
    console.log('🔍 Middleware - Method:', req.method, 'URL:', req.originalUrl);
    console.log('🔍 Middleware - Headers x-project-id:', req.headers['x-project-id']);
    
    const projectId = req.body.projectId ||
        req.headers['x-project-id'] ||
        req.query.projectId;
    
    console.log('🔍 Middleware - Extracted projectId:', projectId);
    
    if (!projectId) {
        console.log('❌ Middleware - No projectId found');
        return res.status(400).json({
            error: 'projectId is required'
        });
    }

    if (!mongoose.Types.ObjectId.isValid(projectId)) {
        console.log('❌ Middleware - Invalid projectId format');
        return res.status(400).json({
            error: 'Invalid projectId format'
        });
    }

    try {
        let project = null;
        const cacheKey = projectId.toString();
        const cached = projectCache.get(cacheKey);

        if (cached && (Date.now() - cached.timestamp) < CACHE_TTL) {
            project = cached.project;
            console.log('✅ Middleware - Project found in cache');
        } else {
            // Debug: First check if the project exists at all
            const projectExists = await Project.findOne({ _id: projectId }).lean();
            console.log('🔍 Middleware - Project exists check:', !!projectExists);
            
            if (projectExists) {
                console.log('🔍 Middleware - Project details - isActive:', projectExists.isActive, 'isDeleted:', projectExists.isDeleted);
            }
            
            project = await Project.findOne({
                _id: projectId,
                isActive: true,
                isDeleted: false
            }).lean();
            console.log('✅ Middleware - Project fetched from DB with filters:', !!project);

            if (project) {
                projectCache.set(cacheKey, {
                    project,
                    timestamp: Date.now()
                });
            }
        }

        if (!project) {
            console.log('❌ Middleware - Project not found with current filters');
            
            // Additional debugging: check what's wrong with the project
            const projectExists = await Project.findOne({ _id: projectId }).lean();
            if (projectExists) {
                const reasons = [];
                if (!projectExists.isActive) reasons.push('project is not active');
                if (projectExists.isDeleted) reasons.push('project is deleted');
                
                console.log('❌ Middleware - Project exists but fails validation:', reasons.join(', '));
                return res.status(404).json({
                    error: 'Project not found, inactive, or deleted',
                    details: reasons.length > 0 ? `Project exists but ${reasons.join(' and ')}` : 'Project validation failed'
                });
            } else {
                console.log('❌ Middleware - Project does not exist in database');
                return res.status(404).json({
                    error: 'Project not found',
                    details: 'No project found with the provided ID'
                });
            }
        }
        
        console.log('✅ Middleware - Validated project:', projectId);
        
        const projectContext = {
            projectId: new mongoose.Types.ObjectId(projectId),
            project: project,
            validated: true
        };
        
        // Store in request object (primary method)
        req.projectContext = projectContext;
        req.projectId = projectContext.projectId; // Also set for backward compatibility
        
        // Generate a unique context ID for this request
        const contextId = `${Date.now()}-${Math.random()}`;
        req.contextId = contextId;
        
        // Store in global context map as fallback
        contextStorage.set(contextId, projectContext);
        
        // Clean up the context when the request ends
        res.on('finish', () => {
            contextStorage.delete(contextId);
        });
        
        console.log('🔗 Middleware - Context stored with ID:', contextId);
        
        // Try AsyncLocalStorage but don't rely on it
        asyncLocalStorage.run(projectContext, () => {
            console.log('🔗 Middleware - AsyncLocalStorage context set, calling next()');
            next();
        });

    } catch (error) {
        console.log('❌ Middleware - Error:', error.message);
        return res.status(500).json({
            error: 'Error validating project',
            details: error.message
        });
    }
};

// Enhanced plugin with multiple fallback methods
export function projectPlugin(schema, options) {
    console.log('🔧 Plugin - Initializing for schema');
    
    if (!schema.paths.projectId) {
        schema.add({
            projectId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Project',
                required: true
            }
        });
    }

    // Helper function to get project context with multiple fallbacks
    function getProjectContext() {
        
        // Method 1: Try AsyncLocalStorage
        let store = asyncLocalStorage.getStore();
        if (store && store.validated) {
            console.log('✅ Plugin - Context from AsyncLocalStorage');
            return store;
        }
        
        // Method 2: Try to find from global context storage
        // This is a fallback - iterate through active contexts
        for (const [contextId, context] of contextStorage.entries()) {
            if (context && context.validated) {
                return context;
            }
        }
        
        console.log('❌ Plugin - No context found');
        return null;
    }

    schema.pre('validate', function (next) {        
        if (this.isNew && !this.projectId) {
            console.log('🔍 Plugin - Checking for projectId...');
            const context = getProjectContext();
            
            if (context && context.projectId && context.validated) {
                this.projectId = context.projectId;
            } else {
                return next(new Error('No valid projectId found in context'));
            }
        }
        next();
    });

    schema.pre(['updateOne', 'findOneAndUpdate', 'updateMany', 'replaceOne'], function (next) {        
        const update = this.getUpdate();        
        if (!update.projectId && !update.$set?.projectId) {
            const context = getProjectContext();
            
            if (context && context.projectId && context.validated) {
                this.set({ projectId: context.projectId });
            } else {
                return next(new Error('No valid projectId found in context'));
            }
        }
        next();
    });

    schema.pre([
        'find',
        'findOne',
        'findOneAndUpdate',
        'findOneAndDelete',
        'findOneAndRemove',
        'count',
        'countDocuments',
        'distinct',
        'deleteOne',
        'deleteMany',
        'updateOne',
        'updateMany'
    ], function () {        
        const context = getProjectContext();

        if (context && context.projectId) {
            const currentConditions = this.getQuery();
            
            if (!currentConditions.projectId) {
                this.where({ projectId: context.projectId });
            } else {
            }
        } else {
            console.log('⚠️ Plugin - No projectId context for query filter');
        }
    });

    schema.pre('aggregate', function () {        
        const context = getProjectContext();

        if (context && context.projectId) {
            const pipeline = this.pipeline();
            
            const firstStage = pipeline[0];
            if (!firstStage || !firstStage.$match || !firstStage.$match.projectId) {
                console.log('✅ Plugin - Adding projectId $match stage:', context.projectId);
                this.pipeline().unshift({
                    $match: { projectId: context.projectId }
                });
            } else {
                console.log('ℹ️ Plugin - ProjectId already in pipeline');
            }
        } else {
            console.log('⚠️ Plugin - No projectId context for aggregation');
        }
    });
}
