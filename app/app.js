import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { createServer } from 'http';
import { Server } from 'socket.io';
import connectDB from './data-db/connection.js';
import { runSeeder } from './startup/seeder.js';
import authRoutes from './routes/v1/auth.js';
import userRoutes from './routes/v1/user.js';
import roleRoutes from './routes/v1/role.js';
import permissionRoutes from './routes/v1/permissions.js';
import companyRoutes from './routes/v1/company.js';
import jobTitleRoutes from './routes/v1/jobTitle.js';
import locationRoutes from './routes/v1/location.js';
import meetingProcessRoutes from './routes/v1/meetingProcess.js';
import meetingRoutes from './routes/v1/meeting.js';
import fileSystemRoutes from './routes/v1/fileSystem.js';
import evidenceRoutes from './routes/v1/evidence.js';
import evidenceReviewNote from './routes/v1/evidenceReviewNote.js';
import evidenceCategoryRoutes from './routes/v1/evidenceCategory.js';
import evidenceReviewRoutes from './routes/v1/evidenceReview.js';
import evidenceReviewCheckRoutes from './routes/v1/evidenceReviewCheck.js';
import evidenceReviewAttachmentTypeRoutes from './routes/v1/evidenceReviewAttachmentType.js';
import revisionModelRoutes from './routes/v1/revisionModel.js';
import settingRoutes from './routes/v1/setting.js';
import exportRoutes from './routes/v1/export.js';
import projectRoutes from './routes/v1/project.js';
import timetablesRoutes from './routes/v1/timetable.js';
import reportRoutes from './routes/v1/report/report.js';
import riskRoutes from './routes/v1/report/risk.js';
import financialAbstractRoutes from './routes/v1/report/financialAbstract.js';
import dashboardRoutes from './routes/v1/dashboard.js';
import i18n from 'i18n';
import cookieParser from 'cookie-parser';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import swaggerJSDoc from 'swagger-jsdoc';

dotenv.config();
//
const app = express();
const server = createServer(app);
const io = new Server(server, {
    cors: {
        origin: process.env.FRONTEND_URL || "http://localhost:3000",
        methods: ["GET", "POST"]
    }
});

app.set('trust proxy', 1); // Trust first proxy (needed for express-rate-limit behind Docker/proxy)

// Security middleware
app.use(helmet());
app.use(cors());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

i18n.configure({
    locales: ['en', 'ar'],
    directory: path.join(path.dirname(__dirname), 'app/locales'),
    defaultLocale: 'en',
    queryParameter: 'lang',
    cookie: 'lang',
    header: 'accept-language',
    autoReload: true,
    syncFiles: true,
    objectNotation: true
});

app.use(cookieParser());
app.use(i18n.init);

// Custom middleware to handle Accept-Language header properly
app.use((req, res, next) => {
    const acceptLanguage = req.headers['accept-language'];
    
    if (acceptLanguage && ['en', 'ar'].includes(acceptLanguage)) {
        req.setLocale(acceptLanguage);
    }
    
    next();
});

// // Rate limiting
// const limiter = rateLimit({
//     windowMs: 15 * 60 * 1000, // 15 minutes
//     max: 100, // limit each IP to 100 requests per windowMs
//     message: 'Too many requests from this IP, please try again later.'
// });
// app.use('/api/', limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Make io available to all requests
app.use((req, res, next) => {
    req.io = io;
    next();
});

// Connect to database
connectDB();

// Run seeder on startup
runSeeder();

const swaggerDefinition = {
    openapi: '3.0.0',
    info: {
        title: 'PMO User Management API',
        version: '1.0.0',
        description: 'API documentation for PMO User Management',
    },
    servers: [
        {
            url: 'https://sar-stg-pmo-portal-api.wulooj.com/api',
            description: 'Development API server'
        }
    ],
    components: {
        securitySchemes: {
            bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT',
            },
        },
        schemas: {
            User: {
                type: 'object',
                required: ['nameAr', 'nameEn', 'email', 'phone', 'username', 'password', 'roleId'],
                properties: {
                    nameAr: { type: 'string' },
                    nameEn: { type: 'string' },
                    email: { type: 'string', format: 'email' },
                    phone: { type: 'string' },
                    username: { type: 'string' },
                    password: { type: 'string' },
                    roleId: { type: 'string' },
                    jobTitleId: { type: 'string' },
                    companyId: { type: 'string' }
                }
            },
            Role: {
                type: 'object',
                required: ['nameEn'],
                properties: {
                    nameEn: { type: 'string' },
                    nameAr: { type: 'string' },
                    description: { type: 'string' },
                    permissions: { type: 'object' },
                    has_full_permission: { type: 'boolean' },
                    add: { type: 'boolean' },
                    edit: { type: 'boolean' },
                    delete: { type: 'boolean' },
                    import: { type: 'boolean' },
                    export: { type: 'boolean' },
                    isSuperAdmin: { type: 'boolean' },
                    view_type: { type: 'string' },
                    isActive: { type: 'boolean' }
                }
            },
            Company: {
                type: 'object',
                properties: {
                    nameAr: { type: 'string' },
                    nameEn: { type: 'string' },
                    phone: { type: 'string' },
                    address: { type: 'string' },
                    address_ar: { type: 'string' },
                    email: { type: 'string', format: 'email' },
                    isActive: { type: 'boolean' },
                    createdBy: { type: 'string' },
                    modifiedBy: { type: 'string' },
                    isDeleted: { type: 'boolean' }
                }
            },
            JobTitle: {
                type: 'object',
                properties: {
                    nameAr: { type: 'string' },
                    nameEn: { type: 'string' },
                    isActive: { type: 'boolean' },
                    createdBy: { type: 'string' },
                    modifiedBy: { type: 'string' },
                    isDeleted: { type: 'boolean' }
                }
            },
            Location: {
                type: 'object',
                properties: {
                    nameAr: { type: 'string' },
                    nameEn: { type: 'string' },
                    isActive: { type: 'boolean' },
                    createdBy: { type: 'string' },
                    modifiedBy: { type: 'string' },
                    isDeleted: { type: 'boolean' }
                }
            },
            Meeting: {
                type: 'object',
                properties: {
                    title: { type: 'string' },
                    purpose: { type: 'string' },
                    date: { type: 'string', format: 'date' },
                    startTime: { type: 'string' },
                    endTime: { type: 'string' },
                    organizerId: { type: 'string' },
                    locationId: { type: 'string' },
                    meetingAgenda: { type: 'array', items: { type: 'string' } },
                    previousProcesses: { type: 'array', items: { $ref: '#/components/schemas/MeetingProcess' } },
                    processes: { type: 'array', items: { $ref: '#/components/schemas/MeetingProcess' } },
                    discussion_subjects: { type: 'array', items: { type: 'string' } },
                    participants: { type: 'array', items: { type: 'object', properties: { user: { type: 'string' }, jobTitle: { type: 'string' }, status: { type: 'string' }, joinedAt: { type: 'string', format: 'date-time' } } } },
                    createdBy: { type: 'string' },
                    modifiedBy: { type: 'string' },
                    isDeleted: { type: 'boolean' }
                }
            },
            MeetingProcess: {
                type: 'object',
                properties: {
                    name: { type: 'string' },
                    createdBy: { type: 'string' },
                    modifiedBy: { type: 'string' },
                    isDeleted: { type: 'boolean' }
                }
            },
            FileSystemItem: {
                type: 'object',
                properties: {
                    name: { type: 'string' },
                    type: { type: 'string', enum: ['file', 'folder'] },
                    parentId: { type: 'string' },
                    path: { type: 'string' },
                    mimeType: { type: 'string' },
                    size: { type: 'number' },
                    originalName: { type: 'string' },
                    fileUrl: { type: 'string' },
                    createdBy: { type: 'string' },
                    projectId: { type: 'string' },
                    isPublic: { type: 'boolean' },
                    createdAt: { type: 'string', format: 'date-time' },
                    updatedAt: { type: 'string', format: 'date-time' }
                }
            }
        }
    },
};

const options = {
    swaggerDefinition,
    apis: [
        path.join(__dirname, 'routes/v1/*.js'),
        path.join(__dirname, 'models/*.js')
    ],
};

const swaggerSpec = swaggerJSDoc(options);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get('/api-docs.json', (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerSpec);
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/roles', roleRoutes);
app.use('/api/permissions', permissionRoutes);
app.use('/api/file-system', fileSystemRoutes);
app.use('/api/companies', companyRoutes);
app.use('/api/job-titles', jobTitleRoutes);
app.use('/api/locations', locationRoutes);
app.use('/api/meeting-processes', meetingProcessRoutes);
app.use('/api/meetings', meetingRoutes);
app.use('/api/evidences', evidenceRoutes);
app.use('/api/evidence-review-notes', evidenceReviewNote);
app.use('/api/evidence-review-checks', evidenceReviewCheckRoutes);
app.use('/api/evidence-categories', evidenceCategoryRoutes);
app.use('/api/evidence-reviews', evidenceReviewRoutes);
app.use('/api/evidence-review-attachment-types', evidenceReviewAttachmentTypeRoutes);
app.use('/api/settings', settingRoutes);
app.use('/api/revision-models', revisionModelRoutes);
app.use('/api/exports', exportRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/timetables', timetablesRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/reports/risks', riskRoutes);
app.use('/api/reports/financial/abstracts', financialAbstractRoutes);
app.use('/api/dashboard', dashboardRoutes);



// Default route
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'PMO User Management API',
        version: '1.0.0'
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err);

    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message
    });
});

// Handle 404
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: req.__('messages.route_not_found')
    });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// Socket.IO connection handling
io.on('connection', (socket) => {
    console.log('User connected:', socket.id);
    
    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

export default app;