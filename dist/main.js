/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ([
/* 0 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
const common_1 = __webpack_require__(1);
const config_1 = __webpack_require__(2);
const core_1 = __webpack_require__(3);
const app_module_1 = __webpack_require__(4);
const mongoose_1 = __importDefault(__webpack_require__(62));
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const logger = new common_1.Logger('Bootstrap');
    const configService = app.get(config_1.ConfigService);
    const port = configService.get('PORT') || 3001;
    console.log('MONGODB_URI =', process.env.MONGODB_URI);
    console.log('Mongo connected host =', mongoose_1.default.connection.host);
    console.log('Mongo connected db   =', mongoose_1.default.connection.name);
    app.setGlobalPrefix('api');
    app.enableVersioning({
        type: common_1.VersioningType.URI,
        defaultVersion: '1',
    });
    const clientUrl = configService.get('CLIENT_URL', '*');
    app.enableCors({
        origin: (origin, callback) => {
            if (!origin)
                return callback(null, true);
            if (clientUrl === '*' ||
                origin === clientUrl ||
                origin.startsWith('http://localhost') ||
                origin.startsWith('http://127.0.0.1')) {
                return callback(null, true);
            }
            return callback(new Error('Not allowed by CORS'), false);
        },
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
        credentials: true,
    });
    app.enableShutdownHooks();
    await app.listen(port);
    logger.log(`🚀 Server đang chạy tại: http://localhost:${port}/api/v1`);
}
bootstrap();


/***/ }),
/* 1 */
/***/ ((module) => {

"use strict";
module.exports = require("@nestjs/common");

/***/ }),
/* 2 */
/***/ ((module) => {

"use strict";
module.exports = require("@nestjs/config");

/***/ }),
/* 3 */
/***/ ((module) => {

"use strict";
module.exports = require("@nestjs/core");

/***/ }),
/* 4 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AppModule = void 0;
const common_1 = __webpack_require__(1);
const config_1 = __webpack_require__(2);
const event_emitter_1 = __webpack_require__(5);
const mongoose_1 = __webpack_require__(6);
const schedule_1 = __webpack_require__(7);
const serve_static_1 = __webpack_require__(8);
const Joi = __importStar(__webpack_require__(9));
const path_1 = __webpack_require__(10);
const app_controller_1 = __webpack_require__(11);
const app_service_1 = __webpack_require__(12);
const auth_module_1 = __webpack_require__(13);
const bookings_module_1 = __webpack_require__(43);
const common_module_1 = __webpack_require__(112);
const upload_module_1 = __webpack_require__(117);
const companies_module_1 = __webpack_require__(71);
const dashboard_module_1 = __webpack_require__(121);
const drivers_module_1 = __webpack_require__(127);
const health_module_1 = __webpack_require__(131);
const locations_module_1 = __webpack_require__(45);
const mail_module_1 = __webpack_require__(72);
const maps_module_1 = __webpack_require__(134);
const notifications_module_1 = __webpack_require__(136);
const payments_module_1 = __webpack_require__(139);
const reviews_module_1 = __webpack_require__(145);
const trips_module_1 = __webpack_require__(44);
const users_module_1 = __webpack_require__(42);
const vehicles_module_1 = __webpack_require__(86);
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            schedule_1.ScheduleModule.forRoot(),
            event_emitter_1.EventEmitterModule.forRoot(),
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                validationSchema: Joi.object({
                    NODE_ENV: Joi.string()
                        .valid('development', 'production', 'test')
                        .default('development'),
                    PORT: Joi.number().default(3000),
                    MONGODB_URI: Joi.string().required().description('Connection String'),
                    DB_NAME: Joi.string().required().description('Database Name'),
                    JWT_SECRET: Joi.string().required(),
                    JWT_EXPIRATION_TIME: Joi.string().default('7d'),
                    SEAT_HOLD_DURATION_MINUTES: Joi.number().default(15),
                    MAIL_HOST: Joi.string().required(),
                    MAIL_PORT: Joi.number().required(),
                    MAIL_USER: Joi.string().required(),
                    MAIL_PASSWORD: Joi.string().required(),
                    MAIL_FROM_ADDRESS: Joi.string().required(),
                    MAIL_FROM_NAME: Joi.string().required(),
                    API_BASE_URL: Joi.string().required(),
                    CLIENT_URL: Joi.string().required(),
                }),
                validationOptions: {
                    allowUnknown: true,
                    abortEarly: true,
                    retryWrites: false,
                },
            }),
            mongoose_1.MongooseModule.forRootAsync({
                imports: [config_1.ConfigModule],
                useFactory: (configService) => ({
                    uri: configService.get('MONGODB_URI'),
                    dbName: configService.get('DB_NAME'),
                    retryAttempts: 3,
                }),
                inject: [config_1.ConfigService],
            }),
            serve_static_1.ServeStaticModule.forRoot({
                rootPath: (0, path_1.join)(__dirname, '..', '..', 'uploads'),
                serveRoot: '/api/uploads',
            }),
            common_module_1.CommonModule,
            mail_module_1.MailModule,
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            drivers_module_1.DriversModule,
            companies_module_1.CompaniesModule,
            bookings_module_1.BookingsModule,
            vehicles_module_1.VehiclesModule,
            trips_module_1.TripsModule,
            locations_module_1.LocationsModule,
            notifications_module_1.NotificationsModule,
            dashboard_module_1.DashboardModule,
            payments_module_1.PaymentsModule,
            maps_module_1.MapsModule,
            reviews_module_1.ReviewsModule,
            health_module_1.HealthModule,
            upload_module_1.UploadModule,
            event_emitter_1.EventEmitterModule.forRoot(),
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);


/***/ }),
/* 5 */
/***/ ((module) => {

"use strict";
module.exports = require("@nestjs/event-emitter");

/***/ }),
/* 6 */
/***/ ((module) => {

"use strict";
module.exports = require("@nestjs/mongoose");

/***/ }),
/* 7 */
/***/ ((module) => {

"use strict";
module.exports = require("@nestjs/schedule");

/***/ }),
/* 8 */
/***/ ((module) => {

"use strict";
module.exports = require("@nestjs/serve-static");

/***/ }),
/* 9 */
/***/ ((module) => {

"use strict";
module.exports = require("joi");

/***/ }),
/* 10 */
/***/ ((module) => {

"use strict";
module.exports = require("path");

/***/ }),
/* 11 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AppController = void 0;
const common_1 = __webpack_require__(1);
const app_service_1 = __webpack_require__(12);
let AppController = class AppController {
    constructor(appService) {
        this.appService = appService;
    }
    getHello() {
        return this.appService.getHello();
    }
};
exports.AppController = AppController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", String)
], AppController.prototype, "getHello", null);
exports.AppController = AppController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [typeof (_a = typeof app_service_1.AppService !== "undefined" && app_service_1.AppService) === "function" ? _a : Object])
], AppController);


/***/ }),
/* 12 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AppService = void 0;
const common_1 = __webpack_require__(1);
let AppService = class AppService {
    getHello() {
        return 'OBTP API v1 System is Running!';
    }
};
exports.AppService = AppService;
exports.AppService = AppService = __decorate([
    (0, common_1.Injectable)()
], AppService);


/***/ }),
/* 13 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AuthModule = void 0;
const common_1 = __webpack_require__(1);
const config_1 = __webpack_require__(2);
const jwt_1 = __webpack_require__(14);
const passport_1 = __webpack_require__(15);
const business_logic_1 = __webpack_require__(16);
const event_emitter_1 = __webpack_require__(5);
const users_module_1 = __webpack_require__(42);
const mail_module_1 = __webpack_require__(72);
const auth_controller_1 = __webpack_require__(105);
const auth_service_1 = __webpack_require__(107);
const jwt_strategy_1 = __webpack_require__(109);
const token_module_1 = __webpack_require__(111);
let AuthModule = class AuthModule {
};
exports.AuthModule = AuthModule;
exports.AuthModule = AuthModule = __decorate([
    (0, common_1.Module)({
        imports: [
            event_emitter_1.EventEmitterModule.forRoot(),
            mail_module_1.MailModule,
            token_module_1.TokenModule,
            (0, common_1.forwardRef)(() => users_module_1.UsersModule),
            passport_1.PassportModule.register({ defaultStrategy: 'jwt' }),
            jwt_1.JwtModule.registerAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: async (configService) => {
                    const secret = configService.get('JWT_SECRET');
                    const expiresInRaw = configService.get('JWT_EXPIRATION_TIME', business_logic_1.AUTH_CONSTANTS.DEFAULTS.JWT_EXPIRATION_TIME);
                    return {
                        secret,
                        signOptions: {
                            expiresIn: expiresInRaw,
                        },
                    };
                },
            }),
        ],
        controllers: [auth_controller_1.AuthController],
        providers: [
            auth_service_1.AuthService,
            jwt_strategy_1.JwtStrategy,
        ],
        exports: [auth_service_1.AuthService, jwt_1.JwtModule, passport_1.PassportModule],
    })
], AuthModule);


/***/ }),
/* 14 */
/***/ ((module) => {

"use strict";
module.exports = require("@nestjs/jwt");

/***/ }),
/* 15 */
/***/ ((module) => {

"use strict";
module.exports = require("@nestjs/passport");

/***/ }),
/* 16 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(17), exports);
__exportStar(__webpack_require__(20), exports);
__exportStar(__webpack_require__(21), exports);
__exportStar(__webpack_require__(22), exports);
__exportStar(__webpack_require__(24), exports);
__exportStar(__webpack_require__(25), exports);
__exportStar(__webpack_require__(27), exports);
__exportStar(__webpack_require__(28), exports);
__exportStar(__webpack_require__(29), exports);
__exportStar(__webpack_require__(30), exports);
__exportStar(__webpack_require__(31), exports);
__exportStar(__webpack_require__(39), exports);
__exportStar(__webpack_require__(40), exports);
__exportStar(__webpack_require__(41), exports);


/***/ }),
/* 17 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.VN_PHONE_REGEX = exports.PASSWORD_STRONG_REGEX = void 0;
exports.generateRandomToken = generateRandomToken;
exports.hashPassword = hashPassword;
exports.comparePassword = comparePassword;
const bcrypt = __importStar(__webpack_require__(18));
const crypto = __importStar(__webpack_require__(19));
function generateRandomToken(length = 32) {
    return crypto.randomBytes(length).toString("hex");
}
async function hashPassword(plainText, rounds = 10) {
    return bcrypt.hash(plainText, rounds);
}
async function comparePassword(plainText, hash) {
    return bcrypt.compare(plainText, hash);
}
exports.PASSWORD_STRONG_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
exports.VN_PHONE_REGEX = /(84|0[3|5|7|8|9])+([0-9]{8})\b/;


/***/ }),
/* 18 */
/***/ ((module) => {

"use strict";
module.exports = require("bcryptjs");

/***/ }),
/* 19 */
/***/ ((module) => {

"use strict";
module.exports = require("crypto");

/***/ }),
/* 20 */
/***/ ((__unused_webpack_module, exports) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.generateRandomString = generateRandomString;
exports.generateTicketCode = generateTicketCode;
exports.calculateTotalAmount = calculateTotalAmount;
exports.calculateHoldExpiration = calculateHoldExpiration;
function generateRandomString(length, charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789") {
    let result = "";
    for (let i = 0; i < length; i++) {
        result += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    return result;
}
function generateTicketCode(prefix = "TICKET") {
    const randomPart = generateRandomString(6);
    return `${prefix}-${randomPart}`;
}
function calculateTotalAmount(passengerCount, unitPrice) {
    return passengerCount * unitPrice;
}
function calculateHoldExpiration(minutes) {
    return new Date(Date.now() + minutes * 60 * 1000);
}


/***/ }),
/* 21 */
/***/ ((__unused_webpack_module, exports) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.BUS_PRESETS = exports.AUTH_CONSTANTS = exports.BUSINESS_CONSTANTS = void 0;
exports.BUSINESS_CONSTANTS = {
    BOOKING: {
        SEAT_HOLD_DURATION_MINUTES: 15,
        MAX_SEATS_PER_BOOKING: 5,
    },
    REVIEW: {
        EDIT_WINDOW_DAYS: 7,
    },
    PAYMENT: {
        DEFAULT_CURRENCY: "VND",
        TRANSACTION_TIMEOUT_SECONDS: 600,
    },
    SYSTEM: {
        DEFAULT_PAGE_SIZE: 10,
        MAX_PAGE_SIZE: 100,
    },
    REGEX: {
        MONGO_ID: /^[0-9a-fA-F]{24}$/,
    },
};
exports.AUTH_CONSTANTS = {
    PASSWORD_STRONG_REGEX: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    VN_PHONE_REGEX: /((09|03|07|08|05)+([0-9]{8})\b)/g,
    REGEX: {
        MONGO_ID: /^[0-9a-fA-F]{24}$/,
    },
    DEFAULTS: {
        EMAIL_VERIFICATION_EXPIRATION_MS: 86400000,
        PASSWORD_RESET_EXPIRATION_MS: 3600000,
        JWT_EXPIRATION_TIME: "7d",
        MIN_PASSWORD_LENGTH: 6,
        MIN_NEW_PASSWORD_LENGTH: 8,
    },
};
exports.BUS_PRESETS = [
    {
        label: "Xe Limousine 9 chỗ",
        type: "Limousine",
        f: 1,
        r: 4,
        c: 3,
        a: [2],
        fr: [4],
    },
    {
        label: "Xe ghế ngồi 16 chỗ (Ford Transit)",
        type: "Ghế ngồi",
        f: 1,
        r: 5,
        c: 4,
        a: [2],
        fr: [5],
    },
    {
        label: "Xe ghế ngồi 29 chỗ (Samco)",
        type: "Ghế ngồi",
        f: 1,
        r: 7,
        c: 5,
        a: [3],
    },
    {
        label: "Xe Giường nằm 34 phòng (VIP)",
        type: "Giường nằm VIP",
        f: 2,
        r: 6,
        c: 3,
        a: [2],
    },
    {
        label: "Xe Giường nằm 40 chỗ (Thaco)",
        type: "Giường nằm",
        f: 2,
        r: 7,
        c: 3,
        a: [2],
    },
    {
        label: "Xe Giường nằm 44 chỗ phổ thông",
        type: "Giường nằm",
        f: 2,
        r: 8,
        c: 3,
        a: [2],
    },
];


/***/ }),
/* 22 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.calculateDateRange = calculateDateRange;
exports.fillMissingChartDates = fillMissingChartDates;
exports.groupChartDataByMonth = groupChartDataByMonth;
exports.getCurrentMonthParams = getCurrentMonthParams;
exports.formatMonthFromDate = formatMonthFromDate;
const dayjs_1 = __importDefault(__webpack_require__(23));
function calculateDateRange(periodStr) {
    const days = parseInt(periodStr.replace("d", ""), 10) || 30;
    return (0, dayjs_1.default)().subtract(days, "day").startOf("day").toDate();
}
function fillMissingChartDates(rawData, startDate, endDate = new Date()) {
    const filledData = [];
    const rawMap = new Map(rawData.map((d) => [d.date, d]));
    const currentDate = (0, dayjs_1.default)(startDate);
    const lastDate = (0, dayjs_1.default)(endDate);
    for (let d = currentDate; d.isBefore(lastDate) || d.isSame(lastDate, "day"); d = d.add(1, "day")) {
        const dateStr = d.format("YYYY-MM-DD");
        if (rawMap.has(dateStr)) {
            filledData.push(rawMap.get(dateStr));
        }
        else {
            filledData.push({
                date: dateStr,
                revenue: 0,
                bookings: 0,
            });
        }
    }
    return filledData;
}
function groupChartDataByMonth(data) {
    const monthMap = new Map();
    data.forEach((item) => {
        const date = new Date(item.date);
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
        const existing = monthMap.get(monthKey);
        if (existing) {
            existing.revenue += item.revenue;
            existing.bookings += item.bookings;
        }
        else {
            monthMap.set(monthKey, {
                revenue: item.revenue,
                bookings: item.bookings,
            });
        }
    });
    return Array.from(monthMap.entries())
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([key, value]) => ({
        month: key,
        revenue: value.revenue,
        bookings: value.bookings,
    }));
}
function getCurrentMonthParams() {
    const now = new Date();
    return {
        month: now.getMonth() + 1,
        year: now.getFullYear(),
    };
}
function formatMonthFromDate(dateStr) {
    const date = new Date(dateStr);
    return `Tháng ${date.getMonth() + 1}/${date.getFullYear()}`;
}


/***/ }),
/* 23 */
/***/ ((module) => {

"use strict";
module.exports = require("dayjs");

/***/ }),
/* 24 */
/***/ ((__unused_webpack_module, exports) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.FINANCE_CONFIG = void 0;
exports.calculatePlatformCommission = calculatePlatformCommission;
exports.calculateCompanyNetRevenue = calculateCompanyNetRevenue;
exports.FINANCE_CONFIG = {
    PLATFORM_COMMISSION_RATE: 0.1,
};
function calculatePlatformCommission(grossAmount) {
    return grossAmount * exports.FINANCE_CONFIG.PLATFORM_COMMISSION_RATE;
}
function calculateCompanyNetRevenue(grossAmount) {
    return grossAmount * (1 - exports.FINANCE_CONFIG.PLATFORM_COMMISSION_RATE);
}


/***/ }),
/* 25 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.generateLocationSlug = generateLocationSlug;
exports.createSafeSearchRegex = createSafeSearchRegex;
exports.parseCoordinates = parseCoordinates;
const slugify_1 = __importDefault(__webpack_require__(26));
function generateLocationSlug(name) {
    return (0, slugify_1.default)(name, {
        lower: true,
        strict: true,
        trim: true,
    });
}
function createSafeSearchRegex(keyword) {
    if (!keyword || keyword.trim().length < 2)
        return null;
    const decoded = decodeURIComponent(keyword);
    const escaped = decoded.trim().replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
    return new RegExp(escaped, "i");
}
function parseCoordinates(lat, lon) {
    const latitude = parseFloat(lat || "");
    const longitude = parseFloat(lon || "");
    if (isNaN(latitude) || isNaN(longitude))
        return null;
    return [longitude, latitude];
}


/***/ }),
/* 26 */
/***/ (function(module) {


;(function (name, root, factory) {
  if (true) {
    module.exports = factory()
    module.exports["default"] = factory()
  }
  /* istanbul ignore next */
  else // removed by dead control flow
{}
}('slugify', this, function () {
  var charMap = JSON.parse('{"$":"dollar","%":"percent","&":"and","<":"less",">":"greater","|":"or","¢":"cent","£":"pound","¤":"currency","¥":"yen","©":"(c)","ª":"a","®":"(r)","º":"o","À":"A","Á":"A","Â":"A","Ã":"A","Ä":"A","Å":"A","Æ":"AE","Ç":"C","È":"E","É":"E","Ê":"E","Ë":"E","Ì":"I","Í":"I","Î":"I","Ï":"I","Ð":"D","Ñ":"N","Ò":"O","Ó":"O","Ô":"O","Õ":"O","Ö":"O","Ø":"O","Ù":"U","Ú":"U","Û":"U","Ü":"U","Ý":"Y","Þ":"TH","ß":"ss","à":"a","á":"a","â":"a","ã":"a","ä":"a","å":"a","æ":"ae","ç":"c","è":"e","é":"e","ê":"e","ë":"e","ì":"i","í":"i","î":"i","ï":"i","ð":"d","ñ":"n","ò":"o","ó":"o","ô":"o","õ":"o","ö":"o","ø":"o","ù":"u","ú":"u","û":"u","ü":"u","ý":"y","þ":"th","ÿ":"y","Ā":"A","ā":"a","Ă":"A","ă":"a","Ą":"A","ą":"a","Ć":"C","ć":"c","Č":"C","č":"c","Ď":"D","ď":"d","Đ":"DJ","đ":"dj","Ē":"E","ē":"e","Ė":"E","ė":"e","Ę":"e","ę":"e","Ě":"E","ě":"e","Ğ":"G","ğ":"g","Ģ":"G","ģ":"g","Ĩ":"I","ĩ":"i","Ī":"i","ī":"i","Į":"I","į":"i","İ":"I","ı":"i","Ķ":"k","ķ":"k","Ļ":"L","ļ":"l","Ľ":"L","ľ":"l","Ł":"L","ł":"l","Ń":"N","ń":"n","Ņ":"N","ņ":"n","Ň":"N","ň":"n","Ō":"O","ō":"o","Ő":"O","ő":"o","Œ":"OE","œ":"oe","Ŕ":"R","ŕ":"r","Ř":"R","ř":"r","Ś":"S","ś":"s","Ş":"S","ş":"s","Š":"S","š":"s","Ţ":"T","ţ":"t","Ť":"T","ť":"t","Ũ":"U","ũ":"u","Ū":"u","ū":"u","Ů":"U","ů":"u","Ű":"U","ű":"u","Ų":"U","ų":"u","Ŵ":"W","ŵ":"w","Ŷ":"Y","ŷ":"y","Ÿ":"Y","Ź":"Z","ź":"z","Ż":"Z","ż":"z","Ž":"Z","ž":"z","Ə":"E","ƒ":"f","Ơ":"O","ơ":"o","Ư":"U","ư":"u","ǈ":"LJ","ǉ":"lj","ǋ":"NJ","ǌ":"nj","Ș":"S","ș":"s","Ț":"T","ț":"t","ə":"e","˚":"o","Ά":"A","Έ":"E","Ή":"H","Ί":"I","Ό":"O","Ύ":"Y","Ώ":"W","ΐ":"i","Α":"A","Β":"B","Γ":"G","Δ":"D","Ε":"E","Ζ":"Z","Η":"H","Θ":"8","Ι":"I","Κ":"K","Λ":"L","Μ":"M","Ν":"N","Ξ":"3","Ο":"O","Π":"P","Ρ":"R","Σ":"S","Τ":"T","Υ":"Y","Φ":"F","Χ":"X","Ψ":"PS","Ω":"W","Ϊ":"I","Ϋ":"Y","ά":"a","έ":"e","ή":"h","ί":"i","ΰ":"y","α":"a","β":"b","γ":"g","δ":"d","ε":"e","ζ":"z","η":"h","θ":"8","ι":"i","κ":"k","λ":"l","μ":"m","ν":"n","ξ":"3","ο":"o","π":"p","ρ":"r","ς":"s","σ":"s","τ":"t","υ":"y","φ":"f","χ":"x","ψ":"ps","ω":"w","ϊ":"i","ϋ":"y","ό":"o","ύ":"y","ώ":"w","Ё":"Yo","Ђ":"DJ","Є":"Ye","І":"I","Ї":"Yi","Ј":"J","Љ":"LJ","Њ":"NJ","Ћ":"C","Џ":"DZ","А":"A","Б":"B","В":"V","Г":"G","Д":"D","Е":"E","Ж":"Zh","З":"Z","И":"I","Й":"J","К":"K","Л":"L","М":"M","Н":"N","О":"O","П":"P","Р":"R","С":"S","Т":"T","У":"U","Ф":"F","Х":"H","Ц":"C","Ч":"Ch","Ш":"Sh","Щ":"Sh","Ъ":"U","Ы":"Y","Ь":"","Э":"E","Ю":"Yu","Я":"Ya","а":"a","б":"b","в":"v","г":"g","д":"d","е":"e","ж":"zh","з":"z","и":"i","й":"j","к":"k","л":"l","м":"m","н":"n","о":"o","п":"p","р":"r","с":"s","т":"t","у":"u","ф":"f","х":"h","ц":"c","ч":"ch","ш":"sh","щ":"sh","ъ":"u","ы":"y","ь":"","э":"e","ю":"yu","я":"ya","ё":"yo","ђ":"dj","є":"ye","і":"i","ї":"yi","ј":"j","љ":"lj","њ":"nj","ћ":"c","ѝ":"u","џ":"dz","Ґ":"G","ґ":"g","Ғ":"GH","ғ":"gh","Қ":"KH","қ":"kh","Ң":"NG","ң":"ng","Ү":"UE","ү":"ue","Ұ":"U","ұ":"u","Һ":"H","һ":"h","Ә":"AE","ә":"ae","Ө":"OE","ө":"oe","Ա":"A","Բ":"B","Գ":"G","Դ":"D","Ե":"E","Զ":"Z","Է":"E\'","Ը":"Y\'","Թ":"T\'","Ժ":"JH","Ի":"I","Լ":"L","Խ":"X","Ծ":"C\'","Կ":"K","Հ":"H","Ձ":"D\'","Ղ":"GH","Ճ":"TW","Մ":"M","Յ":"Y","Ն":"N","Շ":"SH","Չ":"CH","Պ":"P","Ջ":"J","Ռ":"R\'","Ս":"S","Վ":"V","Տ":"T","Ր":"R","Ց":"C","Փ":"P\'","Ք":"Q\'","Օ":"O\'\'","Ֆ":"F","և":"EV","ء":"a","آ":"aa","أ":"a","ؤ":"u","إ":"i","ئ":"e","ا":"a","ب":"b","ة":"h","ت":"t","ث":"th","ج":"j","ح":"h","خ":"kh","د":"d","ذ":"th","ر":"r","ز":"z","س":"s","ش":"sh","ص":"s","ض":"dh","ط":"t","ظ":"z","ع":"a","غ":"gh","ف":"f","ق":"q","ك":"k","ل":"l","م":"m","ن":"n","ه":"h","و":"w","ى":"a","ي":"y","ً":"an","ٌ":"on","ٍ":"en","َ":"a","ُ":"u","ِ":"e","ْ":"","٠":"0","١":"1","٢":"2","٣":"3","٤":"4","٥":"5","٦":"6","٧":"7","٨":"8","٩":"9","پ":"p","چ":"ch","ژ":"zh","ک":"k","گ":"g","ی":"y","۰":"0","۱":"1","۲":"2","۳":"3","۴":"4","۵":"5","۶":"6","۷":"7","۸":"8","۹":"9","฿":"baht","ა":"a","ბ":"b","გ":"g","დ":"d","ე":"e","ვ":"v","ზ":"z","თ":"t","ი":"i","კ":"k","ლ":"l","მ":"m","ნ":"n","ო":"o","პ":"p","ჟ":"zh","რ":"r","ს":"s","ტ":"t","უ":"u","ფ":"f","ქ":"k","ღ":"gh","ყ":"q","შ":"sh","ჩ":"ch","ც":"ts","ძ":"dz","წ":"ts","ჭ":"ch","ხ":"kh","ჯ":"j","ჰ":"h","Ṣ":"S","ṣ":"s","Ẁ":"W","ẁ":"w","Ẃ":"W","ẃ":"w","Ẅ":"W","ẅ":"w","ẞ":"SS","Ạ":"A","ạ":"a","Ả":"A","ả":"a","Ấ":"A","ấ":"a","Ầ":"A","ầ":"a","Ẩ":"A","ẩ":"a","Ẫ":"A","ẫ":"a","Ậ":"A","ậ":"a","Ắ":"A","ắ":"a","Ằ":"A","ằ":"a","Ẳ":"A","ẳ":"a","Ẵ":"A","ẵ":"a","Ặ":"A","ặ":"a","Ẹ":"E","ẹ":"e","Ẻ":"E","ẻ":"e","Ẽ":"E","ẽ":"e","Ế":"E","ế":"e","Ề":"E","ề":"e","Ể":"E","ể":"e","Ễ":"E","ễ":"e","Ệ":"E","ệ":"e","Ỉ":"I","ỉ":"i","Ị":"I","ị":"i","Ọ":"O","ọ":"o","Ỏ":"O","ỏ":"o","Ố":"O","ố":"o","Ồ":"O","ồ":"o","Ổ":"O","ổ":"o","Ỗ":"O","ỗ":"o","Ộ":"O","ộ":"o","Ớ":"O","ớ":"o","Ờ":"O","ờ":"o","Ở":"O","ở":"o","Ỡ":"O","ỡ":"o","Ợ":"O","ợ":"o","Ụ":"U","ụ":"u","Ủ":"U","ủ":"u","Ứ":"U","ứ":"u","Ừ":"U","ừ":"u","Ử":"U","ử":"u","Ữ":"U","ữ":"u","Ự":"U","ự":"u","Ỳ":"Y","ỳ":"y","Ỵ":"Y","ỵ":"y","Ỷ":"Y","ỷ":"y","Ỹ":"Y","ỹ":"y","–":"-","‘":"\'","’":"\'","“":"\\\"","”":"\\\"","„":"\\\"","†":"+","•":"*","…":"...","₠":"ecu","₢":"cruzeiro","₣":"french franc","₤":"lira","₥":"mill","₦":"naira","₧":"peseta","₨":"rupee","₩":"won","₪":"new shequel","₫":"dong","€":"euro","₭":"kip","₮":"tugrik","₯":"drachma","₰":"penny","₱":"peso","₲":"guarani","₳":"austral","₴":"hryvnia","₵":"cedi","₸":"kazakhstani tenge","₹":"indian rupee","₺":"turkish lira","₽":"russian ruble","₿":"bitcoin","℠":"sm","™":"tm","∂":"d","∆":"delta","∑":"sum","∞":"infinity","♥":"love","元":"yuan","円":"yen","﷼":"rial","ﻵ":"laa","ﻷ":"laa","ﻹ":"lai","ﻻ":"la"}')
  var locales = JSON.parse('{"bg":{"Й":"Y","Ц":"Ts","Щ":"Sht","Ъ":"A","Ь":"Y","й":"y","ц":"ts","щ":"sht","ъ":"a","ь":"y"},"de":{"Ä":"AE","ä":"ae","Ö":"OE","ö":"oe","Ü":"UE","ü":"ue","ß":"ss","%":"prozent","&":"und","|":"oder","∑":"summe","∞":"unendlich","♥":"liebe"},"es":{"%":"por ciento","&":"y","<":"menor que",">":"mayor que","|":"o","¢":"centavos","£":"libras","¤":"moneda","₣":"francos","∑":"suma","∞":"infinito","♥":"amor"},"fr":{"%":"pourcent","&":"et","<":"plus petit",">":"plus grand","|":"ou","¢":"centime","£":"livre","¤":"devise","₣":"franc","∑":"somme","∞":"infini","♥":"amour"},"pt":{"%":"porcento","&":"e","<":"menor",">":"maior","|":"ou","¢":"centavo","∑":"soma","£":"libra","∞":"infinito","♥":"amor"},"uk":{"И":"Y","и":"y","Й":"Y","й":"y","Ц":"Ts","ц":"ts","Х":"Kh","х":"kh","Щ":"Shch","щ":"shch","Г":"H","г":"h"},"vi":{"Đ":"D","đ":"d"},"da":{"Ø":"OE","ø":"oe","Å":"AA","å":"aa","%":"procent","&":"og","|":"eller","$":"dollar","<":"mindre end",">":"større end"},"nb":{"&":"og","Å":"AA","Æ":"AE","Ø":"OE","å":"aa","æ":"ae","ø":"oe"},"it":{"&":"e"},"nl":{"&":"en"},"sv":{"&":"och","Å":"AA","Ä":"AE","Ö":"OE","å":"aa","ä":"ae","ö":"oe"}}')

  function replace (string, options) {
    if (typeof string !== 'string') {
      throw new Error('slugify: string argument expected')
    }

    options = (typeof options === 'string')
      ? {replacement: options}
      : options || {}

    var locale = locales[options.locale] || {}

    var replacement = options.replacement === undefined ? '-' : options.replacement

    var trim = options.trim === undefined ? true : options.trim

    var slug = string.normalize().split('')
      // replace characters based on charMap
      .reduce(function (result, ch) {
        var appendChar = locale[ch];
        if (appendChar === undefined) appendChar = charMap[ch];
        if (appendChar === undefined) appendChar = ch;
        if (appendChar === replacement) appendChar = ' ';
        return result + appendChar
          // remove not allowed characters
          .replace(options.remove || /[^\w\s$*_+~.()'"!\-:@]+/g, '')
      }, '');

    if (options.strict) {
      slug = slug.replace(/[^A-Za-z0-9\s]/g, '');
    }

    if (trim) {
      slug = slug.trim()
    }

    // Replace spaces with replacement character, treating multiple consecutive
    // spaces as a single space.
    slug = slug.replace(/\s+/g, replacement);

    if (options.lower) {
      slug = slug.toLowerCase()
    }

    return slug
  }

  replace.extend = function (customMap) {
    Object.assign(charMap, customMap)
  }

  return replace
}))


/***/ }),
/* 27 */
/***/ ((__unused_webpack_module, exports) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.generateVerificationEmail = generateVerificationEmail;
exports.generatePasswordResetEmail = generatePasswordResetEmail;
exports.generateBookingSuccessEmail = generateBookingSuccessEmail;
exports.generateCompanyAdminActivationEmail = generateCompanyAdminActivationEmail;
exports.generateCompanyAdminPromotionEmail = generateCompanyAdminPromotionEmail;
function generateVerificationEmail(name, context) {
    const { appName, verifyTokenUrl, expireText } = context;
    const subject = `Xác thực địa chỉ Email cho ${appName}`;
    const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
      <div style="max-width: 600px; margin: 20px auto; padding: 20px; border: 1px solid #ddd; border-radius: 5px;">
        <h2 style="color: #007bff;">Chào ${name},</h2>
        <p>Cảm ơn bạn đã đăng ký tài khoản tại <strong>${appName}</strong>.</p>
        <p>Để hoàn tất quá trình đăng ký và kích hoạt tài khoản, vui lòng nhấp vào nút bên dưới để xác thực địa chỉ email của bạn:</p>
        <p style="text-align: center; margin: 25px 0;">
          <a href="${verifyTokenUrl}" style="background-color: #007bff; color: white; padding: 12px 25px; text-decoration: none; border-radius: 5px; font-size: 16px; display: inline-block;">Xác thực Email của tôi</a>
        </p>
        <p>Nếu nút trên không hoạt động, bạn cũng có thể sao chép và dán URL sau vào thanh địa chỉ của trình duyệt:</p>
        <p style="word-break: break-all;"><a href="${verifyTokenUrl}" style="color: #007bff;">${verifyTokenUrl}</a></p>
        <p>Liên kết xác thực này sẽ có hiệu lực trong vòng <strong>${expireText || "24 giờ"}</strong>.</p>
        <p>Nếu bạn không thực hiện yêu cầu này, vui lòng bỏ qua email này.</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
        <p style="font-size: 0.9em; color: #777;">Trân trọng,<br>Đội ngũ ${appName}</p>
      </div>
    </div>
  `;
    return { subject, html };
}
function generatePasswordResetEmail(name, context) {
    const { appName, resetPasswordUrl, expireText } = context;
    const subject = `Yêu cầu Đặt lại Mật khẩu cho ${appName}`;
    const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
      <div style="max-width: 600px; margin: 20px auto; padding: 20px; border: 1px solid #ddd; border-radius: 5px;">
        <h2 style="color: #dc3545;">Chào ${name},</h2>
        <p>Chúng tôi nhận được yêu cầu đặt lại mật khẩu cho tài khoản của bạn tại <strong>${appName}</strong>.</p>
        <p>Để đặt lại mật khẩu, vui lòng nhấp vào nút bên dưới:</p>
        <p style="text-align: center; margin: 25px 0;">
          <a href="${resetPasswordUrl}" style="background-color: #dc3545; color: white; padding: 12px 25px; text-decoration: none; border-radius: 5px; font-size: 16px; display: inline-block;">Đặt lại Mật khẩu</a>
        </p>
        <p style="word-break: break-all;"><a href="${resetPasswordUrl}" style="color: #dc3545;">${resetPasswordUrl}</a></p>
        <p>Liên kết này có hiệu lực trong vòng <strong>${expireText || "1 giờ"}</strong>.</p>
      </div>
    </div>
  `;
    return { subject, html };
}
function generateBookingSuccessEmail(payload, appName) {
    const subject = `[${appName}] Xác nhận đặt vé thành công - Mã vé: ${payload.ticketCode}`;
    const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6;">
      <h1>Cảm ơn bạn đã đặt vé!</h1>
      <p>Chào <strong>${payload.customerName}</strong>,</p>
      <p>Đơn đặt vé của bạn đã được xác nhận thành công. Chi tiết:</p>
      <ul style="list-style-type: none; padding: 0;">
        <li style="margin-bottom: 10px;"><strong>Mã vé:</strong> <span style="font-size: 1.2em; color: #d9534f; font-weight: bold;">${payload.ticketCode}</span></li>
        <li style="margin-bottom: 10px;"><strong>Hành trình:</strong> ${payload.routeName}</li>
        <li style="margin-bottom: 10px;"><strong>Nhà xe:</strong> ${payload.companyName}</li>
        <li style="margin-bottom: 10px;"><strong>Khởi hành:</strong> ${payload.departureTime}</li>
        <li style="margin-bottom: 10px;"><strong>Số ghế:</strong> ${payload.seatNumbers}</li>
        <li style="margin-bottom: 10px;"><strong>Tổng tiền:</strong> ${payload.totalAmount} VNĐ</li>
      </ul>
      <p>Vui lòng có mặt tại điểm đi trước 30 phút.</p>
      <hr>
      <p style="font-size: 0.8em; color: #777;">Email tự động từ ${appName}.</p>
    </div>
  `;
    return { subject, html };
}
function generateCompanyAdminActivationEmail(name, context) {
    const { appName, verifyTokenUrl } = context;
    const subject = `[${appName}] Kích hoạt tài khoản Quản trị Nhà xe của bạn`;
    const html = `
    <div style="font-family: Arial, sans-serif;">
      <h2>Chào ${name},</h2>
      <p>Một tài khoản quản trị nhà xe đã được tạo cho bạn trên hệ thống <strong>${appName}</strong>.</p>
      <p>Để hoàn tất, vui lòng nhấp vào nút bên dưới để kích hoạt tài khoản và đặt mật khẩu:</p>
      <p style="text-align: center;">
          <a href="${verifyTokenUrl}">Kích hoạt Tài khoản & Đặt Mật khẩu</a>
      </p>
      <p>Liên kết này có hiệu lực trong vòng 24 giờ.</p>
    </div>
  `;
    return { subject, html };
}
function generateCompanyAdminPromotionEmail(name, companyName, context) {
    const { appName, loginUrl } = context;
    const subject = `[${appName}] Tài khoản của bạn đã được nâng cấp quyền`;
    const html = `
    <div style="font-family: Arial, sans-serif;">
        <h2>Chào ${name},</h2>
        <p>Tài khoản của bạn trên hệ thống <strong>${appName}</strong> đã được cấp quyền Quản trị cho nhà xe <strong>${companyName}</strong>.</p>
        <p>Bạn có thể đăng nhập ngay bây giờ bằng mật khẩu hiện tại.</p>
        <p style="text-align: center;">
            <a href="${loginUrl}">Đăng nhập ngay</a>
        </p>
    </div>
  `;
    return { subject, html };
}


/***/ }),
/* 28 */
/***/ ((__unused_webpack_module, exports) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.formatDistance = formatDistance;
exports.formatDuration = formatDuration;
function formatDistance(meters) {
    if (meters < 1000)
        return `${Math.round(meters)} m`;
    return `${(meters / 1000).toFixed(1)} km`;
}
function formatDuration(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours === 0)
        return `${minutes} phút`;
    return `${hours} giờ ${minutes} phút`;
}


/***/ }),
/* 29 */
/***/ ((__unused_webpack_module, exports) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.generatePaymentOrderCode = generatePaymentOrderCode;
exports.formatPaymentDescription = formatPaymentDescription;
function generatePaymentOrderCode() {
    const now = Date.now().toString();
    const random = Math.floor(Math.random() * 1000)
        .toString()
        .padStart(3, "0");
    const rawString = `${now}${random}`;
    return parseInt(rawString.slice(0, 15), 10);
}
function formatPaymentDescription(orderCode) {
    return `TT ve xe ${orderCode}`;
}


/***/ }),
/* 30 */
/***/ ((__unused_webpack_module, exports) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.maskDisplayName = maskDisplayName;
exports.getRatingLabel = getRatingLabel;
function maskDisplayName(name) {
    if (!name)
        return "Anonymous";
    const parts = name.trim().split(" ");
    if (parts.length === 1)
        return parts[0];
    const lastName = parts.pop();
    const firstName = parts[0];
    return `${firstName} ${lastName ? lastName[0] + "..." : ""}`;
}
function getRatingLabel(rating) {
    if (rating >= 5)
        return "Tuyệt vời";
    if (rating >= 4)
        return "Rất tốt";
    if (rating >= 3)
        return "Khá";
    if (rating >= 2)
        return "Trung bình";
    return "Kém";
}


/***/ }),
/* 31 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.initializeTripSeats = initializeTripSeats;
exports.isValidTripTime = isValidTripTime;
const shared_types_1 = __webpack_require__(32);
function initializeTripSeats(vehicle) {
    const generatedSeats = [];
    const processLayout = (layout) => {
        if (!layout)
            return;
        layout.forEach((row) => {
            if (Array.isArray(row)) {
                row.forEach((seatLabel) => {
                    if (seatLabel) {
                        generatedSeats.push({
                            seatNumber: seatLabel,
                            status: shared_types_1.SeatStatus.AVAILABLE,
                        });
                    }
                });
            }
        });
    };
    if (vehicle.seatMap) {
        processLayout(vehicle.seatMap.layout);
    }
    if (vehicle.floors && vehicle.floors > 1 && vehicle.seatMapFloor2) {
        processLayout(vehicle.seatMapFloor2.layout);
    }
    if (generatedSeats.length === 0 &&
        vehicle.totalSeats &&
        vehicle.totalSeats > 0) {
        for (let i = 1; i <= vehicle.totalSeats; i++) {
            generatedSeats.push({
                seatNumber: `G${i}`,
                status: shared_types_1.SeatStatus.AVAILABLE,
            });
        }
    }
    return generatedSeats;
}
function isValidTripTime(depart, arrive) {
    return depart.getTime() < arrive.getTime();
}


/***/ }),
/* 32 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(33), exports);
__exportStar(__webpack_require__(34), exports);
__exportStar(__webpack_require__(35), exports);
__exportStar(__webpack_require__(36), exports);
__exportStar(__webpack_require__(37), exports);
__exportStar(__webpack_require__(38), exports);


/***/ }),
/* 33 */
/***/ ((__unused_webpack_module, exports) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ }),
/* 34 */
/***/ ((__unused_webpack_module, exports) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ }),
/* 35 */
/***/ ((__unused_webpack_module, exports) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ReportPeriod = exports.PayOSCode = exports.PaymentStatus = exports.PaymentMethod = exports.BookingStatus = exports.TripStopStatus = exports.SeatStatus = exports.TripStatus = exports.VehicleStatus = exports.UserAccountStatus = exports.LocationType = exports.CompanyStatus = exports.UserRole = exports.SortOrder = void 0;
var SortOrder;
(function (SortOrder) {
    SortOrder["ASC"] = "asc";
    SortOrder["DESC"] = "desc";
})(SortOrder || (exports.SortOrder = SortOrder = {}));
var UserRole;
(function (UserRole) {
    UserRole["ADMIN"] = "admin";
    UserRole["USER"] = "user";
    UserRole["STAFF"] = "staff";
    UserRole["DRIVER"] = "driver";
    UserRole["COMPANY_ADMIN"] = "company_admin";
})(UserRole || (exports.UserRole = UserRole = {}));
var CompanyStatus;
(function (CompanyStatus) {
    CompanyStatus["ACTIVE"] = "active";
    CompanyStatus["INACTIVE"] = "inactive";
    CompanyStatus["PENDING"] = "pending";
    CompanyStatus["SUSPENDED"] = "suspended";
})(CompanyStatus || (exports.CompanyStatus = CompanyStatus = {}));
var LocationType;
(function (LocationType) {
    LocationType["BUS_STATION"] = "bus_station";
    LocationType["COMPANY_OFFICE"] = "company_office";
    LocationType["PICKUP_POINT"] = "pickup_point";
    LocationType["REST_STOP"] = "rest_stop";
    LocationType["CITY"] = "city";
    LocationType["OTHER"] = "other";
})(LocationType || (exports.LocationType = LocationType = {}));
var UserAccountStatus;
(function (UserAccountStatus) {
    UserAccountStatus["ACTIVE"] = "active";
    UserAccountStatus["BANNED"] = "banned";
    UserAccountStatus["UNVERIFIED"] = "unverified";
})(UserAccountStatus || (exports.UserAccountStatus = UserAccountStatus = {}));
var VehicleStatus;
(function (VehicleStatus) {
    VehicleStatus["ACTIVE"] = "active";
    VehicleStatus["MAINTENANCE"] = "maintenance";
    VehicleStatus["INACTIVE"] = "inactive";
})(VehicleStatus || (exports.VehicleStatus = VehicleStatus = {}));
var TripStatus;
(function (TripStatus) {
    TripStatus["SCHEDULED"] = "scheduled";
    TripStatus["DEPARTED"] = "departed";
    TripStatus["ARRIVED"] = "arrived";
    TripStatus["CANCELLED"] = "cancelled";
})(TripStatus || (exports.TripStatus = TripStatus = {}));
var SeatStatus;
(function (SeatStatus) {
    SeatStatus["AVAILABLE"] = "available";
    SeatStatus["HELD"] = "held";
    SeatStatus["BOOKED"] = "booked";
    SeatStatus["LOCKED"] = "locked";
})(SeatStatus || (exports.SeatStatus = SeatStatus = {}));
var TripStopStatus;
(function (TripStopStatus) {
    TripStopStatus["PENDING"] = "pending";
    TripStopStatus["ARRIVED"] = "arrived";
    TripStopStatus["DEPARTED"] = "departed";
    TripStopStatus["SKIPPED"] = "skipped";
})(TripStopStatus || (exports.TripStopStatus = TripStopStatus = {}));
var BookingStatus;
(function (BookingStatus) {
    BookingStatus["PENDING"] = "pending";
    BookingStatus["HELD"] = "held";
    BookingStatus["CONFIRMED"] = "confirmed";
    BookingStatus["CANCELLED"] = "cancelled";
    BookingStatus["EXPIRED"] = "expired";
})(BookingStatus || (exports.BookingStatus = BookingStatus = {}));
var PaymentMethod;
(function (PaymentMethod) {
    PaymentMethod["PAYOS"] = "payos";
    PaymentMethod["CASH"] = "cash";
    PaymentMethod["BANK_TRANSFER"] = "bank_transfer";
})(PaymentMethod || (exports.PaymentMethod = PaymentMethod = {}));
var PaymentStatus;
(function (PaymentStatus) {
    PaymentStatus["PENDING"] = "pending";
    PaymentStatus["PAID"] = "paid";
    PaymentStatus["FAILED"] = "failed";
    PaymentStatus["CANCELLED"] = "cancelled";
    PaymentStatus["REFUNDED"] = "refunded";
})(PaymentStatus || (exports.PaymentStatus = PaymentStatus = {}));
var PayOSCode;
(function (PayOSCode) {
    PayOSCode["SUCCESS"] = "00";
    PayOSCode["INVALID_ORDER"] = "01";
})(PayOSCode || (exports.PayOSCode = PayOSCode = {}));
var ReportPeriod;
(function (ReportPeriod) {
    ReportPeriod["WEEK"] = "7d";
    ReportPeriod["MONTH"] = "30d";
    ReportPeriod["QUARTER"] = "90d";
    ReportPeriod["YEAR"] = "365d";
})(ReportPeriod || (exports.ReportPeriod = ReportPeriod = {}));


/***/ }),
/* 36 */
/***/ ((__unused_webpack_module, exports) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.isPopulated = isPopulated;
exports.isReferenceId = isReferenceId;
function isPopulated(doc) {
    return (doc !== null &&
        doc !== undefined &&
        typeof doc === "object" &&
        ("_id" in doc || "id" in doc));
}
function isReferenceId(doc) {
    if (!doc)
        return false;
    if (typeof doc === "string")
        return true;
    if (typeof doc === "object" &&
        doc.constructor.name === "ObjectId") {
        return true;
    }
    return false;
}


/***/ }),
/* 37 */
/***/ ((__unused_webpack_module, exports) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));


/***/ }),
/* 38 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.VehicleStatusDisplayMap = exports.CompanyStatusDisplayMap = void 0;
const enums_1 = __webpack_require__(35);
exports.CompanyStatusDisplayMap = {
    [enums_1.CompanyStatus.ACTIVE]: "✅ Đang hoạt động",
    [enums_1.CompanyStatus.INACTIVE]: "⛔ Ngừng hoạt động",
    [enums_1.CompanyStatus.PENDING]: "⏳ Đang chờ",
    [enums_1.CompanyStatus.SUSPENDED]: "🚫 Tạm ngưng",
};
exports.VehicleStatusDisplayMap = {
    [enums_1.VehicleStatus.ACTIVE]: "✅ Sẵn sàng",
    [enums_1.VehicleStatus.MAINTENANCE]: "🔧 Bảo trì",
    [enums_1.VehicleStatus.INACTIVE]: "⛔ Không khả dụng",
};


/***/ }),
/* 39 */
/***/ ((__unused_webpack_module, exports) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.sanitizeUser = sanitizeUser;
exports.canAccessUserProfile = canAccessUserProfile;
function sanitizeUser(user) {
    const obj = typeof user.toObject === "function" ? user.toObject() : user;
    const idStr = obj._id ? obj._id.toString() : obj.id || "";
    const companyIdStr = obj.companyId ? obj.companyId.toString() : undefined;
    return {
        id: idStr,
        _id: idStr,
        email: obj.email,
        name: obj.name,
        phone: obj.phone,
        roles: obj.roles || [],
        companyId: companyIdStr,
        isEmailVerified: !!obj.isEmailVerified,
        isBanned: !!obj.isBanned,
        lastLoginDate: obj.lastLoginDate,
        createdAt: obj.createdAt,
    };
}
function canAccessUserProfile(currentUserId, currentUserRoles, targetUserId) {
    if (currentUserRoles.includes("admin"))
        return true;
    return currentUserId === targetUserId;
}


/***/ }),
/* 40 */
/***/ ((__unused_webpack_module, exports) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.constructVerificationUrl = constructVerificationUrl;
exports.transformMongoId = transformMongoId;
exports.formatCurrency = formatCurrency;
exports.formatNumber = formatNumber;
exports.formatDate = formatDate;
exports.formatPhoneNumber = formatPhoneNumber;
exports.formatSeatNumbers = formatSeatNumbers;
function constructVerificationUrl(baseUrl, path, success, messageKey, accessToken) {
    const cleanBase = baseUrl.replace(/\/$/, "");
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    const url = new URL(`${cleanBase}${cleanPath}`);
    url.searchParams.set("success", String(success));
    url.searchParams.set("message", messageKey);
    if (success && accessToken) {
        url.searchParams.set("accessToken", accessToken);
    }
    return url.toString();
}
function transformMongoId(data) {
    if (!data)
        return data;
    if (Array.isArray(data)) {
        return data.map((item) => transformMongoId(item));
    }
    if (data &&
        typeof data.toString === "function" &&
        /^[0-9a-fA-F]{24}$/.test(data.toString()) &&
        !data.substring) {
        return data.toString();
    }
    if (data instanceof Date) {
        return data;
    }
    if (typeof data === "object") {
        const obj = typeof data.toObject === "function" ? data.toObject() : data;
        const newData = {};
        for (const key in obj) {
            if (Object.prototype.hasOwnProperty.call(obj, key)) {
                if (key === "_id") {
                    newData["id"] = obj[key].toString();
                }
                else if (key === "__v") {
                    continue;
                }
                else {
                    newData[key] = transformMongoId(obj[key]);
                }
            }
        }
        return newData;
    }
    return data;
}
function formatCurrency(amount, compact = false) {
    if (amount === undefined || amount === null)
        return "0₫";
    if (compact) {
        if (amount >= 1_000_000_000) {
            return `${(amount / 1_000_000_000).toFixed(1)} tỷ`;
        }
        if (amount >= 1_000_000) {
            return `${(amount / 1_000_000).toFixed(1)} triệu`;
        }
    }
    return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
}
function formatNumber(num) {
    if (num === undefined || num === null)
        return "0";
    return num.toLocaleString("vi-VN");
}
function formatDate(date, format = "DD/MM/YYYY") {
    if (!date)
        return "";
    const d = new Date(date);
    if (isNaN(d.getTime()))
        return "Invalid Date";
    const day = d.getDate().toString().padStart(2, "0");
    const month = (d.getMonth() + 1).toString().padStart(2, "0");
    const year = d.getFullYear();
    const hours = d.getHours().toString().padStart(2, "0");
    const minutes = d.getMinutes().toString().padStart(2, "0");
    switch (format) {
        case "DD/MM/YYYY":
            return `${day}/${month}/${year}`;
        case "YYYY-MM-DD":
            return `${year}-${month}-${day}`;
        case "DD/MM/YYYY HH:mm":
            return `${day}/${month}/${year} ${hours}:${minutes}`;
        case "HH:mm DD/MM/YYYY":
            return `${hours}:${minutes} ${day}/${month}/${year}`;
        default:
            return `${day}/${month}/${year}`;
    }
}
function formatPhoneNumber(phone) {
    if (!phone)
        return "";
    const cleaned = phone.replace(/\D/g, "");
    const match = cleaned.match(/^(\d{4})(\d{3})(\d{3})$/);
    if (match) {
        return `${match[1]} ${match[2]} ${match[3]}`;
    }
    return phone;
}
function formatSeatNumbers(seats) {
    if (!seats || seats.length === 0)
        return "";
    if (seats.length <= 3) {
        return seats.join(", ");
    }
    return `${seats.slice(0, 3).join(", ")} và ${seats.length - 3} ghế khác`;
}


/***/ }),
/* 41 */
/***/ ((__unused_webpack_module, exports) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.generateSeatMapLayout = generateSeatMapLayout;
exports.calculateVehicleConfig = calculateVehicleConfig;
function generateSeatMapLayout(rows, columns, aisles, seatPrefix, fullRows = []) {
    if (rows <= 0 || columns <= 0)
        throw new Error("Số hàng và số cột phải lớn hơn 0.");
    let seatCount = 0;
    const layout = [];
    for (let r = 1; r <= rows; r++) {
        const newRow = [];
        const isFullRow = fullRows.includes(r);
        for (let c = 1; c <= columns; c++) {
            if (!isFullRow && aisles.includes(c)) {
                newRow.push(null);
            }
            else {
                seatCount++;
                const seatNumber = `${seatPrefix}${seatCount.toString().padStart(2, "0")}`;
                newRow.push(seatNumber);
            }
        }
        layout.push(newRow);
    }
    return { seatCount, seatMap: { rows, cols: columns, layout } };
}
function calculateVehicleConfig(rows, cols, aisles, floors, fullRows = []) {
    const f1 = generateSeatMapLayout(rows, cols, aisles, "A", fullRows);
    let totalSeats = f1.seatCount;
    let seatMapFloor2 = undefined;
    if (floors > 1) {
        const f2 = generateSeatMapLayout(rows, cols, aisles, "B", fullRows);
        totalSeats += f2.seatCount;
        seatMapFloor2 = f2.seatMap;
    }
    return {
        totalSeats,
        seatMapFloor1: f1.seatMap,
        seatMapFloor2,
    };
}


/***/ }),
/* 42 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UsersModule = void 0;
const common_1 = __webpack_require__(1);
const mongoose_1 = __webpack_require__(6);
const bookings_module_1 = __webpack_require__(43);
const auth_module_1 = __webpack_require__(13);
const user_schema_1 = __webpack_require__(82);
const users_controller_1 = __webpack_require__(104);
const users_repository_1 = __webpack_require__(83);
const users_service_1 = __webpack_require__(77);
let UsersModule = class UsersModule {
};
exports.UsersModule = UsersModule;
exports.UsersModule = UsersModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: user_schema_1.UserDefinition.name, schema: user_schema_1.UserSchema },
            ]),
            (0, common_1.forwardRef)(() => auth_module_1.AuthModule),
            (0, common_1.forwardRef)(() => bookings_module_1.BookingsModule),
        ],
        controllers: [users_controller_1.UsersController],
        providers: [users_service_1.UsersService, users_repository_1.UsersRepository],
        exports: [users_service_1.UsersService, users_repository_1.UsersRepository],
    })
], UsersModule);


/***/ }),
/* 43 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.BookingsModule = void 0;
const common_1 = __webpack_require__(1);
const config_1 = __webpack_require__(2);
const mongoose_1 = __webpack_require__(6);
const trips_module_1 = __webpack_require__(44);
const users_module_1 = __webpack_require__(42);
const bookings_controller_1 = __webpack_require__(100);
const bookings_repository_1 = __webpack_require__(78);
const bookings_service_1 = __webpack_require__(101);
const booking_schema_1 = __webpack_require__(79);
const bookings_hold_cleanup_service_1 = __webpack_require__(103);
let BookingsModule = class BookingsModule {
};
exports.BookingsModule = BookingsModule;
exports.BookingsModule = BookingsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: booking_schema_1.BookingDefinition.name, schema: booking_schema_1.BookingSchema },
            ]),
            config_1.ConfigModule,
            (0, common_1.forwardRef)(() => trips_module_1.TripsModule),
            (0, common_1.forwardRef)(() => users_module_1.UsersModule),
        ],
        controllers: [bookings_controller_1.BookingsController],
        providers: [bookings_service_1.BookingsService, bookings_repository_1.BookingsRepository, bookings_hold_cleanup_service_1.BookingsHoldCleanupService],
        exports: [bookings_service_1.BookingsService, bookings_repository_1.BookingsRepository],
    })
], BookingsModule);


/***/ }),
/* 44 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.TripsModule = void 0;
const common_1 = __webpack_require__(1);
const event_emitter_1 = __webpack_require__(5);
const mongoose_1 = __webpack_require__(6);
const bookings_module_1 = __webpack_require__(43);
const locations_module_1 = __webpack_require__(45);
const companies_module_1 = __webpack_require__(71);
const company_schema_1 = __webpack_require__(80);
const location_schema_1 = __webpack_require__(70);
const vehicle_schema_1 = __webpack_require__(85);
const vehicles_module_1 = __webpack_require__(86);
const trip_schema_1 = __webpack_require__(81);
const trip_scheduler_service_1 = __webpack_require__(98);
const trips_controller_1 = __webpack_require__(99);
const trips_repository_1 = __webpack_require__(96);
const trips_service_1 = __webpack_require__(90);
let TripsModule = class TripsModule {
};
exports.TripsModule = TripsModule;
exports.TripsModule = TripsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: trip_schema_1.TripDefinition.name, schema: trip_schema_1.TripSchema },
                { name: 'Company', schema: company_schema_1.CompanySchema },
                { name: 'Vehicle', schema: vehicle_schema_1.VehicleSchema },
                { name: 'Location', schema: location_schema_1.LocationSchema },
            ]),
            event_emitter_1.EventEmitterModule.forRoot(),
            (0, common_1.forwardRef)(() => vehicles_module_1.VehiclesModule),
            (0, common_1.forwardRef)(() => companies_module_1.CompaniesModule),
            (0, common_1.forwardRef)(() => bookings_module_1.BookingsModule),
            locations_module_1.LocationsModule,
        ],
        controllers: [trips_controller_1.TripsController],
        providers: [trips_service_1.TripsService, trips_repository_1.TripsRepository, trip_scheduler_service_1.TripSchedulerService],
        exports: [trips_service_1.TripsService, trips_repository_1.TripsRepository],
    })
], TripsModule);


/***/ }),
/* 45 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.LocationsModule = void 0;
const common_1 = __webpack_require__(1);
const mongoose_1 = __webpack_require__(6);
const locations_controller_1 = __webpack_require__(46);
const locations_repository_1 = __webpack_require__(69);
const locations_service_1 = __webpack_require__(68);
const location_schema_1 = __webpack_require__(70);
let LocationsModule = class LocationsModule {
};
exports.LocationsModule = LocationsModule;
exports.LocationsModule = LocationsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: location_schema_1.LocationDefinition.name, schema: location_schema_1.LocationSchema },
            ]),
        ],
        controllers: [locations_controller_1.LocationsController],
        providers: [locations_service_1.LocationsService, locations_repository_1.LocationsRepository],
        exports: [locations_service_1.LocationsService, locations_repository_1.LocationsRepository],
    })
], LocationsModule);


/***/ }),
/* 46 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.LocationsController = void 0;
const common_1 = __webpack_require__(1);
const shared_types_1 = __webpack_require__(32);
const validation_1 = __webpack_require__(47);
const mongoose_1 = __webpack_require__(62);
const jwt_auth_guard_1 = __webpack_require__(63);
const roles_guard_1 = __webpack_require__(65);
const roles_decorator_1 = __webpack_require__(66);
const zod_validation_pipe_1 = __webpack_require__(67);
const locations_service_1 = __webpack_require__(68);
let LocationsController = class LocationsController {
    constructor(locationsService) {
        this.locationsService = locationsService;
    }
    async findPopular() {
        const data = await this.locationsService.findPopular();
        return data;
    }
    search(keyword) {
        return this.locationsService.search(keyword);
    }
    findByProvince(province) {
        return this.locationsService.findAll({ province });
    }
    findAll(type, province) {
        return this.locationsService.findAll({ type, province });
    }
    findOne(id) {
        if (!(0, mongoose_1.isValidObjectId)(id)) {
            throw new common_1.BadRequestException('Invalid location id');
        }
        return this.locationsService.findOne(id);
    }
    create(payload) {
        return this.locationsService.create(payload);
    }
    update(id, payload) {
        if (!(0, mongoose_1.isValidObjectId)(id)) {
            throw new common_1.BadRequestException('Invalid location id');
        }
        return this.locationsService.update(id, payload);
    }
    async remove(id) {
        if (!(0, mongoose_1.isValidObjectId)(id)) {
            throw new common_1.BadRequestException('Invalid location id');
        }
        await this.locationsService.remove(id);
    }
};
exports.LocationsController = LocationsController;
__decorate([
    (0, common_1.Get)('popular'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], LocationsController.prototype, "findPopular", null);
__decorate([
    (0, common_1.Get)('search'),
    __param(0, (0, common_1.Query)('q')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LocationsController.prototype, "search", null);
__decorate([
    (0, common_1.Get)('province'),
    __param(0, (0, common_1.Query)('province')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LocationsController.prototype, "findByProvince", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('type')),
    __param(1, (0, common_1.Query)('province')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], LocationsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LocationsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(shared_types_1.UserRole.ADMIN),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.createLocationSchema)),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], LocationsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(shared_types_1.UserRole.ADMIN),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.updateLocationSchema)),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], LocationsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(shared_types_1.UserRole.ADMIN),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LocationsController.prototype, "remove", null);
exports.LocationsController = LocationsController = __decorate([
    (0, common_1.Controller)('locations'),
    __metadata("design:paramtypes", [typeof (_a = typeof locations_service_1.LocationsService !== "undefined" && locations_service_1.LocationsService) === "function" ? _a : Object])
], LocationsController);


/***/ }),
/* 47 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
__exportStar(__webpack_require__(48), exports);
__exportStar(__webpack_require__(50), exports);
__exportStar(__webpack_require__(51), exports);
__exportStar(__webpack_require__(52), exports);
__exportStar(__webpack_require__(53), exports);
__exportStar(__webpack_require__(54), exports);
__exportStar(__webpack_require__(55), exports);
__exportStar(__webpack_require__(56), exports);
__exportStar(__webpack_require__(57), exports);
__exportStar(__webpack_require__(58), exports);
__exportStar(__webpack_require__(59), exports);
__exportStar(__webpack_require__(60), exports);
__exportStar(__webpack_require__(61), exports);


/***/ }),
/* 48 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ActivateAccountSchema = exports.ResetPasswordSchema = exports.ForgotPasswordSchema = exports.ResendVerificationSchema = exports.LoginSchema = exports.RegisterSchema = void 0;
const business_logic_1 = __webpack_require__(16);
const zod_1 = __webpack_require__(49);
const passwordSchema = zod_1.z
    .string()
    .min(8, { message: "Mật khẩu phải có ít nhất 8 ký tự" })
    .regex(business_logic_1.PASSWORD_STRONG_REGEX, {
    message: "Mật khẩu phải chứa ít nhất 1 chữ hoa, 1 chữ thường, 1 số và 1 ký tự đặc biệt",
});
exports.RegisterSchema = zod_1.z
    .object({
    email: zod_1.z.email({ message: "Email không đúng định dạng" }),
    phone: zod_1.z.string().min(1, { message: "Số điện thoại không được để trống" }),
    name: zod_1.z.string().min(1, { message: "Tên không được để trống" }),
    password: passwordSchema,
    confirmPassword: zod_1.z.string().min(1, { message: "Vui lòng xác nhận mật khẩu" }),
})
    .refine((data) => data.password === data.confirmPassword, {
    message: "Xác nhận mật khẩu không khớp",
    path: ["confirmPassword"],
});
exports.LoginSchema = zod_1.z.object({
    identifier: zod_1.z
        .string()
        .min(1, { message: "Email hoặc Số điện thoại không được để trống" }),
    password: zod_1.z.string().min(6, { message: "Mật khẩu phải có ít nhất 6 ký tự" }),
});
exports.ResendVerificationSchema = zod_1.z.object({
    email: zod_1.z.email({ message: "Email không đúng định dạng" }),
});
exports.ForgotPasswordSchema = zod_1.z.object({
    email: zod_1.z.email({ message: "Email không đúng định dạng" }),
});
exports.ResetPasswordSchema = zod_1.z
    .object({
    token: zod_1.z.string().min(1, { message: "Token không được để trống" }),
    newPassword: passwordSchema,
    confirmNewPassword: zod_1.z.string(),
})
    .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Xác nhận mật khẩu không khớp",
    path: ["confirmNewPassword"],
});
exports.ActivateAccountSchema = zod_1.z
    .object({
    token: zod_1.z.string().min(1, { message: "Token không được để trống" }),
    newPassword: zod_1.z
        .string()
        .min(8, { message: "Mật khẩu mới phải có ít nhất 8 ký tự" }),
    confirmNewPassword: zod_1.z.string(),
})
    .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Xác nhận mật khẩu không khớp",
    path: ["confirmNewPassword"],
});


/***/ }),
/* 49 */
/***/ ((module) => {

"use strict";
module.exports = require("zod");

/***/ }),
/* 50 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UpdateBookingCustomerSchema = exports.ConfirmBookingSchema = exports.LookupBookingSchema = exports.CreateBookingSchema = void 0;
const business_logic_1 = __webpack_require__(16);
const zod_1 = __webpack_require__(49);
const PassengerInputSchema = zod_1.z.object({
    name: zod_1.z.string().min(1, "Tên hành khách không được để trống"),
    phone: zod_1.z
        .string()
        .regex(business_logic_1.AUTH_CONSTANTS.VN_PHONE_REGEX, "Số điện thoại hành khách không hợp lệ"),
    seatNumber: zod_1.z.string().min(1),
});
exports.CreateBookingSchema = zod_1.z.object({
    tripId: zod_1.z
        .string()
        .regex(business_logic_1.BUSINESS_CONSTANTS.REGEX.MONGO_ID, "Trip ID invalid"),
    passengers: zod_1.z
        .array(PassengerInputSchema)
        .min(1, "Phải có ít nhất 1 hành khách")
        .max(business_logic_1.BUSINESS_CONSTANTS.BOOKING.MAX_SEATS_PER_BOOKING, `Tối đa ${business_logic_1.BUSINESS_CONSTANTS.BOOKING.MAX_SEATS_PER_BOOKING} ghế một lần`),
    contactName: zod_1.z.string().min(1, "Tên liên hệ bắt buộc"),
    contactPhone: zod_1.z
        .string()
        .regex(business_logic_1.AUTH_CONSTANTS.VN_PHONE_REGEX, "Số điện thoại liên hệ không hợp lệ"),
    contactEmail: zod_1.z.email().optional().or(zod_1.z.literal("")),
});
exports.LookupBookingSchema = zod_1.z.object({
    identifier: zod_1.z.string().min(1, "Mã tra cứu không được trống"),
    contactPhone: zod_1.z
        .string()
        .regex(business_logic_1.AUTH_CONSTANTS.VN_PHONE_REGEX, "Số điện thoại không hợp lệ"),
});
exports.ConfirmBookingSchema = zod_1.z.object({
    paidAmount: zod_1.z.number().min(0),
    paymentMethod: zod_1.z.string().min(1),
    transactionDateTime: zod_1.z.string(),
});
exports.UpdateBookingCustomerSchema = zod_1.z.object({
    contactName: zod_1.z.string().min(1, "Tên liên hệ bắt buộc"),
    contactPhone: zod_1.z
        .string()
        .regex(business_logic_1.AUTH_CONSTANTS.VN_PHONE_REGEX, "Số điện thoại không hợp lệ"),
});


/***/ }),
/* 51 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ParamIdSchema = exports.PaginationQuerySchema = exports.MongoIdSchema = void 0;
const business_logic_1 = __webpack_require__(16);
const shared_types_1 = __webpack_require__(32);
const zod_1 = __webpack_require__(49);
exports.MongoIdSchema = zod_1.z
    .string()
    .regex(business_logic_1.BUSINESS_CONSTANTS.REGEX.MONGO_ID, "Invalid MongoDB ObjectId");
exports.PaginationQuerySchema = zod_1.z.object({
    page: zod_1.z.coerce.number().int().min(1).default(1),
    limit: zod_1.z.coerce
        .number()
        .int()
        .min(1)
        .max(business_logic_1.BUSINESS_CONSTANTS.SYSTEM.MAX_PAGE_SIZE)
        .default(business_logic_1.BUSINESS_CONSTANTS.SYSTEM.DEFAULT_PAGE_SIZE),
    search: zod_1.z.string().optional(),
    sortBy: zod_1.z.string().optional(),
    order: zod_1.z.enum(shared_types_1.SortOrder).optional().default(shared_types_1.SortOrder.ASC),
});
exports.ParamIdSchema = zod_1.z.object({
    id: exports.MongoIdSchema,
});


/***/ }),
/* 52 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.updateCompanySchema = exports.createCompanySchema = void 0;
const shared_types_1 = __webpack_require__(32);
const zod_1 = __webpack_require__(49);
const PHONE_REGEX = /^(03|05|07|08|09)\d{8}$/;
const COMPANY_CODE_REGEX = /^[a-zA-Z0-9_]+$/;
exports.createCompanySchema = zod_1.z.object({
    name: zod_1.z.string().min(1, 'Tên nhà xe không được để trống').max(100).trim(),
    code: zod_1.z
        .string()
        .min(2, 'Mã nhà xe quá ngắn')
        .max(20, 'Mã nhà xe quá dài')
        .regex(COMPANY_CODE_REGEX, 'Mã nhà xe chỉ chứa chữ cái, số và (_)')
        .transform((val) => val.toUpperCase()),
    address: zod_1.z.string().max(255).optional(),
    phone: zod_1.z
        .string()
        .regex(PHONE_REGEX, 'Số điện thoại nhà xe không hợp lệ (10 số)')
        .optional()
        .or(zod_1.z.literal('')),
    email: zod_1.z
        .string()
        .email({ message: 'Email công ty không hợp lệ' })
        .max(100, { message: 'Email không được quá 100 ký tự' })
        .optional()
        .or(zod_1.z.literal('')),
    description: zod_1.z.string().max(1000).optional(),
    logoUrl: zod_1.z
        .string()
        .url({ message: 'Logo phải là URL hợp lệ' })
        .optional()
        .or(zod_1.z.literal('')),
    status: zod_1.z.nativeEnum(shared_types_1.CompanyStatus).optional().default(shared_types_1.CompanyStatus.ACTIVE),
    adminName: zod_1.z.string().min(1, { message: 'Tên quản trị viên bắt buộc' }),
    adminEmail: zod_1.z.string().email({ message: 'Email quản trị viên không hợp lệ' }),
    adminPhone: zod_1.z
        .string()
        .regex(PHONE_REGEX, {
        message: 'SĐT quản trị viên không đúng định dạng VN (10 số)',
    }),
});
exports.updateCompanySchema = exports.createCompanySchema
    .omit({
    code: true,
    adminName: true,
    adminEmail: true,
    adminPhone: true,
})
    .partial()
    .refine((data) => {
    if (data.email !== undefined) {
        return data.email && data.email.trim() !== '';
    }
    return true;
}, {
    message: 'Email công ty không được để trống',
    path: ['email'],
})
    .refine((data) => {
    if (data.phone !== undefined) {
        return data.phone && data.phone.trim() !== '';
    }
    return true;
}, {
    message: 'Số điện thoại công ty không được để trống',
    path: ['phone'],
});


/***/ }),
/* 53 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.FinanceReportQuerySchema = void 0;
const business_logic_1 = __webpack_require__(16);
const zod_1 = __webpack_require__(49);
exports.FinanceReportQuerySchema = zod_1.z
    .object({
    period: zod_1.z.string().optional(),
    startDate: zod_1.z.string().optional(),
    endDate: zod_1.z.string().optional(),
    companyId: zod_1.z.string().regex(business_logic_1.BUSINESS_CONSTANTS.REGEX.MONGO_ID).optional(),
})
    .refine((data) => {
    if ((data.startDate && !data.endDate) ||
        (!data.startDate && data.endDate))
        return false;
    return true;
}, { message: "Phải cung cấp cả Ngày bắt đầu và Ngày kết thúc" });


/***/ }),
/* 54 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UpdateDriverSchema = exports.CreateDriverSchema = void 0;
const business_logic_1 = __webpack_require__(16);
const zod_1 = __webpack_require__(49);
exports.CreateDriverSchema = zod_1.z.object({
    name: zod_1.z.string().min(1, "Tên tài xế không được để trống"),
    phone: zod_1.z.string().regex(business_logic_1.AUTH_CONSTANTS.VN_PHONE_REGEX, "SĐT không hợp lệ"),
    licenseNumber: zod_1.z.string().min(1, "Bằng lái xe bắt buộc"),
    idCardNumber: zod_1.z.string().min(9, "CCCD/CMND không hợp lệ"),
    experienceYears: zod_1.z.coerce.number().min(0).optional().default(0),
});
exports.UpdateDriverSchema = exports.CreateDriverSchema.partial().extend({
    status: zod_1.z.enum(["active", "inactive"]).optional(),
});


/***/ }),
/* 55 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.updateLocationSchema = exports.createLocationSchema = void 0;
const shared_types_1 = __webpack_require__(32);
const zod_1 = __webpack_require__(49);
const geoJsonPointSchema = zod_1.z.object({
    type: zod_1.z.literal("Point"),
    coordinates: zod_1.z.tuple([zod_1.z.number(), zod_1.z.number()]).refine((coords) => {
        const [lon, lat] = coords;
        return lon >= -180 && lon <= 180 && lat >= -90 && lat <= 90;
    }, {
        message: "Tọa độ không hợp lệ. Kinh độ: -180~180, Vĩ độ: -90~90.",
    }),
});
exports.createLocationSchema = zod_1.z.object({
    name: zod_1.z.string().min(1, { message: "Tên địa điểm bắt buộc" }).max(200).trim(),
    province: zod_1.z.string().min(1, { message: "Tỉnh/Thành bắt buộc" }).trim(),
    district: zod_1.z.string().trim().optional(),
    fullAddress: zod_1.z
        .string()
        .min(5, { message: "Địa chỉ chi tiết bắt buộc" })
        .trim(),
    location: geoJsonPointSchema,
    type: zod_1.z.enum(shared_types_1.LocationType, {
        error: "Loại địa điểm không hợp lệ.",
    }),
    images: zod_1.z.array(zod_1.z.string().url()).optional(),
    isActive: zod_1.z.boolean().default(true).optional(),
});
exports.updateLocationSchema = exports.createLocationSchema.partial();


/***/ }),
/* 56 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CalculateRouteSchema = void 0;
const zod_1 = __webpack_require__(49);
const GeoPointSchema = zod_1.z.object({
    lat: zod_1.z.number().min(-90).max(90, "Vĩ độ không hợp lệ"),
    lng: zod_1.z.number().min(-180).max(180, "Kinh độ không hợp lệ"),
});
exports.CalculateRouteSchema = zod_1.z.object({
    waypoints: zod_1.z
        .array(GeoPointSchema)
        .min(2, "Cần ít nhất 2 tọa độ (Điểm đi & Điểm đến)"),
});


/***/ }),
/* 57 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PayOSWebhookSchema = exports.CreatePaymentLinkSchema = void 0;
const business_logic_1 = __webpack_require__(16);
const zod_1 = __webpack_require__(49);
exports.CreatePaymentLinkSchema = zod_1.z.object({
    bookingId: zod_1.z
        .string()
        .regex(business_logic_1.BUSINESS_CONSTANTS.REGEX.MONGO_ID, "Booking ID invalid"),
});
const WebhookDataSchema = zod_1.z.object({
    orderCode: zod_1.z.number(),
    amount: zod_1.z.number(),
    description: zod_1.z.string(),
    accountNumber: zod_1.z.string(),
    reference: zod_1.z.string(),
    transactionDateTime: zod_1.z.string(),
    currency: zod_1.z.string(),
    paymentLinkId: zod_1.z.string(),
    code: zod_1.z.string(),
    desc: zod_1.z.string(),
    counterAccountBankName: zod_1.z.string().optional().nullable(),
    counterAccountName: zod_1.z.string().optional().nullable(),
    counterAccountNumber: zod_1.z.string().optional().nullable(),
    virtualAccountName: zod_1.z.string().optional().nullable(),
    virtualAccountNumber: zod_1.z.string().optional().nullable(),
});
exports.PayOSWebhookSchema = zod_1.z.object({
    code: zod_1.z.string(),
    desc: zod_1.z.string(),
    success: zod_1.z.boolean(),
    data: WebhookDataSchema,
    signature: zod_1.z.string().min(1),
});


/***/ }),
/* 58 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DriverReviewsQuerySchemaLocal = exports.CreateDriverReviewSchemaLocal = exports.ReviewQuerySchema = exports.UpdateVisibilitySchema = exports.UpdateUserReviewSchema = exports.CreateGuestReviewSchema = exports.CreateReviewSchema = void 0;
const business_logic_1 = __webpack_require__(16);
const zod_1 = __webpack_require__(49);
const MAX_COMMENT_LENGTH = 2000;
exports.CreateReviewSchema = zod_1.z.object({
    tripId: zod_1.z
        .string()
        .regex(business_logic_1.BUSINESS_CONSTANTS.REGEX.MONGO_ID, "Invalid Trip ID"),
    bookingId: zod_1.z
        .string()
        .regex(business_logic_1.BUSINESS_CONSTANTS.REGEX.MONGO_ID, "Invalid Booking ID"),
    rating: zod_1.z.number().int().min(1).max(5),
    comment: zod_1.z.string().max(MAX_COMMENT_LENGTH).optional(),
    isAnonymous: zod_1.z.boolean().optional().default(false),
});
exports.CreateGuestReviewSchema = exports.CreateReviewSchema.extend({
    contactPhone: zod_1.z
        .string()
        .regex(business_logic_1.AUTH_CONSTANTS.VN_PHONE_REGEX, "SĐT không hợp lệ"),
});
exports.UpdateUserReviewSchema = zod_1.z.object({
    rating: zod_1.z.number().int().min(1).max(5).optional(),
    comment: zod_1.z.string().max(MAX_COMMENT_LENGTH).optional(),
});
exports.UpdateVisibilitySchema = zod_1.z.object({
    isVisible: zod_1.z.boolean(),
});
exports.ReviewQuerySchema = zod_1.z.object({
    companyId: zod_1.z.string().regex(business_logic_1.BUSINESS_CONSTANTS.REGEX.MONGO_ID).optional(),
    tripId: zod_1.z.string().regex(business_logic_1.BUSINESS_CONSTANTS.REGEX.MONGO_ID).optional(),
    userId: zod_1.z.string().regex(business_logic_1.BUSINESS_CONSTANTS.REGEX.MONGO_ID).optional(),
    rating: zod_1.z.coerce.number().min(1).max(5).optional(),
});
exports.CreateDriverReviewSchemaLocal = zod_1.z.object({
    bookingId: zod_1.z.string().min(1),
    rating: zod_1.z.coerce.number().min(1).max(5),
    comment: zod_1.z.string().max(2000).optional(),
    isAnonymous: zod_1.z.coerce.boolean().optional(),
});
exports.DriverReviewsQuerySchemaLocal = zod_1.z.object({
    driverId: zod_1.z.string().min(1),
    limit: zod_1.z.coerce.number().optional(),
    skip: zod_1.z.coerce.number().optional(),
});


/***/ }),
/* 59 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AssignDriverSchema = exports.SearchTripQuerySchema = exports.UpdateTripSchema = exports.CreateTripSchema = void 0;
const business_logic_1 = __webpack_require__(16);
const shared_types_1 = __webpack_require__(32);
const zod_1 = __webpack_require__(49);
const TripStopSchema = zod_1.z.object({
    locationId: zod_1.z.string().regex(business_logic_1.BUSINESS_CONSTANTS.REGEX.MONGO_ID, {
        message: "Địa điểm không hợp lệ",
    }),
    expectedArrivalTime: zod_1.z.string().refine((val) => !isNaN(Date.parse(val)), {
        message: "Thời gian đến không hợp lệ",
    }),
    expectedDepartureTime: zod_1.z
        .string()
        .refine((val) => !isNaN(Date.parse(val)), {
        message: "Thời gian đi không hợp lệ",
    })
        .optional(),
});
exports.CreateTripSchema = zod_1.z
    .object({
    companyId: zod_1.z.string().regex(business_logic_1.BUSINESS_CONSTANTS.REGEX.MONGO_ID, {
        message: "Company ID không hợp lệ",
    }),
    vehicleId: zod_1.z.string().regex(business_logic_1.BUSINESS_CONSTANTS.REGEX.MONGO_ID, {
        message: "Vehicle ID không hợp lệ",
    }),
    route: zod_1.z.object({
        fromLocationId: zod_1.z.string().regex(business_logic_1.BUSINESS_CONSTANTS.REGEX.MONGO_ID, {
            message: "Điểm đi không hợp lệ",
        }),
        toLocationId: zod_1.z.string().regex(business_logic_1.BUSINESS_CONSTANTS.REGEX.MONGO_ID, {
            message: "Điểm đến không hợp lệ",
        }),
        stops: zod_1.z.array(TripStopSchema).optional(),
    }),
    departureTime: zod_1.z.string().refine((val) => !isNaN(Date.parse(val)), {
        message: "Thời gian khởi hành không hợp lệ",
    }),
    expectedArrivalTime: zod_1.z.string().refine((val) => !isNaN(Date.parse(val)), {
        message: "Thời gian đến không hợp lệ",
    }),
    price: zod_1.z.coerce.number().min(0, "Giá vé không thể là số âm"),
    isRecurrenceTemplate: zod_1.z.boolean().optional().default(false),
})
    .refine((data) => {
    if (!data.departureTime || !data.expectedArrivalTime) {
        return true;
    }
    const start = new Date(data.departureTime);
    const end = new Date(data.expectedArrivalTime);
    return start < end;
}, {
    message: "Thời gian khởi hành phải trước thời gian dự kiến đến",
    path: ["expectedArrivalTime"],
});
exports.UpdateTripSchema = zod_1.z.object({
    price: zod_1.z.coerce.number().min(0).optional(),
    status: zod_1.z.nativeEnum(shared_types_1.TripStatus).optional(),
    departureTime: zod_1.z
        .string()
        .refine((val) => !isNaN(Date.parse(val)), {
        message: "Thời gian khởi hành không hợp lệ",
    })
        .optional(),
    expectedArrivalTime: zod_1.z
        .string()
        .refine((val) => !isNaN(Date.parse(val)), {
        message: "Thời gian đến không hợp lệ",
    })
        .optional(),
    isRecurrenceActive: zod_1.z.boolean().optional(),
    isRecurrenceTemplate: zod_1.z.boolean().optional(),
});
exports.SearchTripQuerySchema = zod_1.z.object({
    from: zod_1.z.string().min(1),
    to: zod_1.z.string().min(1),
    date: zod_1.z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/, { message: "Date format YYYY-MM-DD" }),
    passengers: zod_1.z.coerce.number().min(1).default(1),
});
exports.AssignDriverSchema = zod_1.z.object({
    driverId: zod_1.z.string().regex(business_logic_1.BUSINESS_CONSTANTS.REGEX.MONGO_ID, {
        message: "Tài xế không hợp lệ",
    }),
});


/***/ }),
/* 60 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateCompanyAdminSchema = exports.ChangePasswordSchema = exports.UpdateUserStatusSchema = exports.CreateUserInternalSchema = exports.UpdateUserSchema = void 0;
const business_logic_1 = __webpack_require__(16);
const shared_types_1 = __webpack_require__(32);
const zod_1 = __webpack_require__(49);
const passwordStrongSchema = zod_1.z
    .string()
    .min(business_logic_1.AUTH_CONSTANTS.DEFAULTS.MIN_NEW_PASSWORD_LENGTH, {
    message: `Mật khẩu phải có ít nhất ${business_logic_1.AUTH_CONSTANTS.DEFAULTS.MIN_NEW_PASSWORD_LENGTH} ký tự`,
})
    .regex(business_logic_1.AUTH_CONSTANTS.PASSWORD_STRONG_REGEX, {
    message: "Mật khẩu yếu, yêu cầu ký tự hoa, thường, số, ký tự đặc biệt",
});
exports.UpdateUserSchema = zod_1.z.object({
    name: zod_1.z
        .string()
        .min(2, { message: "Tên phải có ít nhất 2 ký tự" })
        .optional(),
    phone: zod_1.z
        .string()
        .regex(business_logic_1.AUTH_CONSTANTS.VN_PHONE_REGEX, {
        message: "Số điện thoại không đúng định dạng VN",
    })
        .optional(),
});
exports.CreateUserInternalSchema = zod_1.z.object({
    email: zod_1.z.email({ message: "Email không hợp lệ" }),
    phone: zod_1.z.string().regex(business_logic_1.AUTH_CONSTANTS.VN_PHONE_REGEX, {
        message: "Số điện thoại VN không hợp lệ",
    }),
    password: zod_1.z.string().min(6, { message: "Mật khẩu phải từ 6 ký tự" }),
    name: zod_1.z.string().min(1, { message: "Tên bắt buộc" }),
    role: zod_1.z.enum(shared_types_1.UserRole).optional(),
    companyId: zod_1.z
        .string()
        .regex(business_logic_1.BUSINESS_CONSTANTS.REGEX.MONGO_ID, {
        message: "CompanyID không hợp lệ",
    })
        .optional(),
});
exports.UpdateUserStatusSchema = zod_1.z.object({
    isBanned: zod_1.z.boolean({ error: "Trạng thái cấm phải là true/false" }),
});
exports.ChangePasswordSchema = zod_1.z
    .object({
    currentPassword: zod_1.z
        .string()
        .min(1, { message: "Mật khẩu hiện tại bắt buộc" }),
    newPassword: passwordStrongSchema,
    confirmNewPassword: zod_1.z
        .string()
        .min(1, { message: "Xác nhận mật khẩu bắt buộc" }),
})
    .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Mật khẩu xác nhận không khớp",
    path: ["confirmNewPassword"],
});
exports.CreateCompanyAdminSchema = zod_1.z.object({
    name: zod_1.z.string().min(1),
    email: zod_1.z.email(),
    phone: zod_1.z.string().regex(business_logic_1.AUTH_CONSTANTS.VN_PHONE_REGEX),
    companyId: zod_1.z.string().regex(business_logic_1.BUSINESS_CONSTANTS.REGEX.MONGO_ID),
});


/***/ }),
/* 61 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UpdateVehicleSchema = exports.CreateVehicleSchema = void 0;
const business_logic_1 = __webpack_require__(16);
const shared_types_1 = __webpack_require__(32);
const zod_1 = __webpack_require__(49);
const BaseAisleSchema = zod_1.z
    .array(zod_1.z.number().int().max(10))
    .max(5, "Tối đa 5 lối đi");
const BaseFullRowsSchema = zod_1.z.array(zod_1.z.number());
const AislePositionSchema = zod_1.z
    .array(zod_1.z.number().int().min(1).max(10))
    .max(5, "Tối đa 5 lối đi")
    .optional()
    .default([]);
exports.CreateVehicleSchema = zod_1.z.object({
    companyId: zod_1.z
        .string()
        .regex(business_logic_1.BUSINESS_CONSTANTS.REGEX.MONGO_ID, "CompanyID không hợp lệ"),
    vehicleNumber: zod_1.z
        .string()
        .min(1, "Biển số xe không được để trống")
        .max(20, "Biển số xe quá dài")
        .transform((v) => v.toUpperCase()),
    type: zod_1.z.string().min(1, "Vui lòng nhập loại xe hoặc mô tả").max(100),
    description: zod_1.z.string().max(1000).optional(),
    status: zod_1.z.enum(shared_types_1.VehicleStatus).default(shared_types_1.VehicleStatus.ACTIVE).optional(),
    floors: zod_1.z.number().int().min(1).max(2).default(1),
    seatRows: zod_1.z.number().int().min(1).max(50),
    seatColumns: zod_1.z.number().int().min(1).max(10),
    aislePositions: BaseAisleSchema.optional().default([]),
    fullRows: BaseFullRowsSchema.optional().default([]),
});
exports.UpdateVehicleSchema = zod_1.z.object({
    vehicleNumber: zod_1.z
        .string()
        .min(1)
        .max(20)
        .transform((v) => v.toUpperCase())
        .optional(),
    type: zod_1.z.string().min(1).max(100).optional(),
    description: zod_1.z.string().max(1000).optional(),
    status: zod_1.z.enum(shared_types_1.VehicleStatus).optional(),
    floors: zod_1.z.number().int().min(1).max(2).optional(),
    seatRows: zod_1.z.number().int().min(1).max(50).optional(),
    seatColumns: zod_1.z.number().int().min(1).max(10).optional(),
    aislePositions: BaseAisleSchema.optional(),
    fullRows: BaseFullRowsSchema.optional(),
});


/***/ }),
/* 62 */
/***/ ((module) => {

"use strict";
module.exports = require("mongoose");

/***/ }),
/* 63 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.JwtAuthGuard = void 0;
const common_1 = __webpack_require__(1);
const passport_1 = __webpack_require__(15);
const jsonwebtoken_1 = __webpack_require__(64);
let JwtAuthGuard = class JwtAuthGuard extends (0, passport_1.AuthGuard)('jwt') {
    canActivate(context) {
        return super.canActivate(context);
    }
    handleRequest(err, user, info) {
        if (info instanceof jsonwebtoken_1.TokenExpiredError) {
            throw new common_1.UnauthorizedException('Token đã hết hạn.');
        }
        if (info instanceof jsonwebtoken_1.JsonWebTokenError) {
            throw new common_1.UnauthorizedException('Token không hợp lệ.');
        }
        if (err || !user) {
            throw err || new common_1.UnauthorizedException('Chưa xác thực.');
        }
        return user;
    }
};
exports.JwtAuthGuard = JwtAuthGuard;
exports.JwtAuthGuard = JwtAuthGuard = __decorate([
    (0, common_1.Injectable)()
], JwtAuthGuard);


/***/ }),
/* 64 */
/***/ ((module) => {

"use strict";
module.exports = require("jsonwebtoken");

/***/ }),
/* 65 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.RolesGuard = void 0;
const common_1 = __webpack_require__(1);
const core_1 = __webpack_require__(3);
const roles_decorator_1 = __webpack_require__(66);
let RolesGuard = class RolesGuard {
    constructor(reflector) {
        this.reflector = reflector;
    }
    canActivate(context) {
        const requiredRoles = this.reflector.getAllAndOverride(roles_decorator_1.ROLES_KEY, [context.getHandler(), context.getClass()]);
        if (!requiredRoles || requiredRoles.length === 0) {
            return true;
        }
        const { user } = context.switchToHttp().getRequest();
        if (!user || !user.roles) {
            throw new common_1.ForbiddenException('User context invalid.');
        }
        const authUser = user;
        const hasRole = requiredRoles.some((role) => authUser.roles.includes(role));
        if (!hasRole) {
            throw new common_1.ForbiddenException('Không đủ quyền hạn truy cập.');
        }
        return true;
    }
};
exports.RolesGuard = RolesGuard;
exports.RolesGuard = RolesGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof core_1.Reflector !== "undefined" && core_1.Reflector) === "function" ? _a : Object])
], RolesGuard);


/***/ }),
/* 66 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Roles = exports.ROLES_KEY = void 0;
const common_1 = __webpack_require__(1);
exports.ROLES_KEY = 'roles';
const Roles = (...roles) => (0, common_1.SetMetadata)(exports.ROLES_KEY, roles);
exports.Roles = Roles;


/***/ }),
/* 67 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ZodValidationPipe = void 0;
const common_1 = __webpack_require__(1);
const zod_1 = __webpack_require__(49);
let ZodValidationPipe = class ZodValidationPipe {
    constructor(schema) {
        this.schema = schema;
    }
    transform(value, metadata) {
        if (metadata.type !== 'body') {
            return value;
        }
        try {
            return this.schema.parse(value);
        }
        catch (error) {
            if (error instanceof zod_1.ZodError) {
                throw new common_1.BadRequestException({
                    message: 'Validation failed',
                    errors: this.mapErrors(error),
                });
            }
            if (error && typeof error === 'object' && 'issues' in error) {
                throw new common_1.BadRequestException({
                    message: 'Validation failed',
                    errors: this.mapErrors(error),
                });
            }
            throw new common_1.BadRequestException('Validation failed');
        }
    }
    mapErrors(error) {
        return error.issues.map((err) => ({
            field: err.path.join('.'),
            message: err.message,
            code: err.code,
        }));
    }
};
exports.ZodValidationPipe = ZodValidationPipe;
exports.ZodValidationPipe = ZodValidationPipe = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [Object])
], ZodValidationPipe);


/***/ }),
/* 68 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.LocationsService = void 0;
const common_1 = __webpack_require__(1);
const business_logic_1 = __webpack_require__(16);
const locations_repository_1 = __webpack_require__(69);
let LocationsService = class LocationsService {
    constructor(repo) {
        this.repo = repo;
    }
    normalizeKeyword(keyword) {
        const k = (keyword || "").trim();
        const lower = k.toLowerCase();
        if (lower.includes("tp.hcm") ||
            lower.includes("tp hcm") ||
            lower.includes("tphcm") ||
            lower.includes("tp. hồ chí minh") ||
            lower.includes("thành phố hồ chí minh")) {
            return "Hồ Chí Minh";
        }
        if (lower.includes("thành phố hà nội"))
            return "Hà Nội";
        return k;
    }
    async create(payload) {
        const exists = await this.repo.findByNameAndProvince(payload.name, payload.province);
        if (exists) {
            throw new common_1.ConflictException(`Địa điểm "${payload.name}" tại "${payload.province}" đã tồn tại.`);
        }
        const slug = (0, business_logic_1.generateLocationSlug)(payload.name);
        return this.repo.create({ ...payload, slug });
    }
    async findAll(queryData) {
        const filter = {};
        if (queryData.type)
            filter.type = queryData.type;
        if (queryData.province) {
            filter.province = new RegExp(queryData.province, 'i');
        }
        return this.repo.findAll(filter);
    }
    async search(keyword) {
        const raw = (keyword || '').trim();
        if (!raw)
            return [];
        const normalized = raw
            .replace(/^tp\.?\s*/i, '')
            .replace(/^thành phố\s+/i, '')
            .trim();
        const rx1 = (0, business_logic_1.createSafeSearchRegex)(raw);
        const rx2 = (0, business_logic_1.createSafeSearchRegex)(normalized);
        const or = [];
        if (rx1) {
            or.push({ name: { $regex: rx1 } }, { province: { $regex: rx1 } }, { slug: { $regex: rx1 } });
        }
        if (rx2 && normalized.toLowerCase() !== raw.toLowerCase()) {
            or.push({ name: { $regex: rx2 } }, { province: { $regex: rx2 } }, { slug: { $regex: rx2 } });
        }
        if (or.length === 0)
            return [];
        return this.repo.search({ $or: or }, 15);
    }
    async findOne(id) {
        const loc = await this.repo.findById(id);
        if (!loc)
            throw new common_1.NotFoundException('Không tìm thấy địa điểm');
        return loc;
    }
    async findPopular(limit = 10) {
        return this.repo.findPopular(limit);
    }
    async update(id, payload) {
        const updateData = { ...payload };
        if (payload.name) {
            updateData.slug = (0, business_logic_1.generateLocationSlug)(payload.name);
        }
        const updated = await this.repo.update(id, updateData);
        if (!updated)
            throw new common_1.NotFoundException('Không tìm thấy địa điểm để update');
        return updated;
    }
    async remove(id) {
        const deleted = await this.repo.delete(id);
        if (!deleted)
            throw new common_1.NotFoundException('Không tìm thấy địa điểm để xóa');
    }
};
exports.LocationsService = LocationsService;
exports.LocationsService = LocationsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof locations_repository_1.LocationsRepository !== "undefined" && locations_repository_1.LocationsRepository) === "function" ? _a : Object])
], LocationsService);


/***/ }),
/* 69 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.LocationsRepository = void 0;
const common_1 = __webpack_require__(1);
const mongoose_1 = __webpack_require__(6);
const shared_types_1 = __webpack_require__(32);
const mongoose_2 = __webpack_require__(62);
const location_schema_1 = __webpack_require__(70);
let LocationsRepository = class LocationsRepository {
    constructor(locationModel) {
        this.locationModel = locationModel;
    }
    async create(payload) {
        const newDoc = new this.locationModel(payload);
        return (await newDoc.save());
    }
    async findById(id) {
        return this.locationModel.findById(id).exec();
    }
    async findByNameAndProvince(name, province) {
        return this.locationModel
            .findOne({ name, province })
            .exec();
    }
    async findAll(filter = {}) {
        return this.locationModel
            .find(filter)
            .sort({ province: 1, name: 1 })
            .exec();
    }
    async search(filter, limit = 15) {
        return this.locationModel
            .find(filter)
            .sort({ province: 1, name: 1 })
            .limit(limit)
            .exec();
    }
    async findPopular(limit = 10) {
        return this.locationModel
            .find({
            type: { $in: [shared_types_1.LocationType.BUS_STATION, shared_types_1.LocationType.CITY] },
            popular: true,
            isActive: true,
        })
            .sort({ routes: -1 })
            .limit(limit)
            .exec();
    }
    async update(id, updateData) {
        return this.locationModel
            .findByIdAndUpdate(id, { $set: updateData }, { new: true })
            .exec();
    }
    async delete(id) {
        return this.locationModel
            .findByIdAndDelete(id)
            .exec();
    }
};
exports.LocationsRepository = LocationsRepository;
exports.LocationsRepository = LocationsRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(location_schema_1.LocationDefinition.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object])
], LocationsRepository);


/***/ }),
/* 70 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.LocationSchema = exports.LocationDefinition = void 0;
const mongoose_1 = __webpack_require__(6);
const sharedTypes = __importStar(__webpack_require__(32));
let LocationDefinition = class LocationDefinition {
};
exports.LocationDefinition = LocationDefinition;
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: true, trim: true, index: 'text' }),
    __metadata("design:type", String)
], LocationDefinition.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, trim: true, unique: true, sparse: true }),
    __metadata("design:type", String)
], LocationDefinition.prototype, "slug", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: true, trim: true, index: true }),
    __metadata("design:type", String)
], LocationDefinition.prototype, "province", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, trim: true }),
    __metadata("design:type", String)
], LocationDefinition.prototype, "district", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: true, trim: true }),
    __metadata("design:type", String)
], LocationDefinition.prototype, "fullAddress", void 0);
__decorate([
    (0, mongoose_1.Prop)((0, mongoose_1.raw)({
        type: { type: String, enum: ['Point'], default: 'Point', required: true },
        coordinates: { type: [Number], required: true },
    })),
    __metadata("design:type", typeof (_a = typeof sharedTypes !== "undefined" && sharedTypes.GeoJsonPoint) === "function" ? _a : Object)
], LocationDefinition.prototype, "location", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, enum: sharedTypes.LocationType, required: true }),
    __metadata("design:type", typeof (_b = typeof sharedTypes !== "undefined" && sharedTypes.LocationType) === "function" ? _b : Object)
], LocationDefinition.prototype, "type", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [String], default: [] }),
    __metadata("design:type", Array)
], LocationDefinition.prototype, "images", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: true, index: true }),
    __metadata("design:type", Boolean)
], LocationDefinition.prototype, "isActive", void 0);
exports.LocationDefinition = LocationDefinition = __decorate([
    (0, mongoose_1.Schema)({
        collection: 'locations',
        timestamps: true,
        toJSON: {
            virtuals: true,
            transform: (_, ret) => {
                delete ret._id;
                delete ret.__v;
            },
        },
    })
], LocationDefinition);
exports.LocationSchema = mongoose_1.SchemaFactory.createForClass(LocationDefinition);
exports.LocationSchema.index({ location: '2dsphere' });
exports.LocationSchema.index({ province: 1, name: 1 });


/***/ }),
/* 71 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CompaniesModule = void 0;
const common_1 = __webpack_require__(1);
const mongoose_1 = __webpack_require__(6);
const mail_module_1 = __webpack_require__(72);
const users_module_1 = __webpack_require__(42);
const companies_controller_1 = __webpack_require__(75);
const companies_repository_1 = __webpack_require__(84);
const companies_service_1 = __webpack_require__(76);
const company_schema_1 = __webpack_require__(80);
let CompaniesModule = class CompaniesModule {
};
exports.CompaniesModule = CompaniesModule;
exports.CompaniesModule = CompaniesModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: company_schema_1.CompanyDefinition.name, schema: company_schema_1.CompanySchema },
            ]),
            (0, common_1.forwardRef)(() => users_module_1.UsersModule),
            (0, common_1.forwardRef)(() => users_module_1.UsersModule),
            mail_module_1.MailModule,
        ],
        controllers: [companies_controller_1.CompaniesController],
        providers: [companies_service_1.CompaniesService, companies_repository_1.CompaniesRepository],
        exports: [companies_service_1.CompaniesService, companies_repository_1.CompaniesRepository, mongoose_1.MongooseModule],
    })
], CompaniesModule);


/***/ }),
/* 72 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.MailModule = void 0;
const common_1 = __webpack_require__(1);
const config_1 = __webpack_require__(2);
const mail_service_1 = __webpack_require__(73);
let MailModule = class MailModule {
};
exports.MailModule = MailModule;
exports.MailModule = MailModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        imports: [config_1.ConfigModule],
        providers: [mail_service_1.MailService],
        exports: [mail_service_1.MailService],
    })
], MailModule);


/***/ }),
/* 73 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var MailService_1;
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.MailService = void 0;
const common_1 = __webpack_require__(1);
const config_1 = __webpack_require__(2);
const business_logic_1 = __webpack_require__(16);
const nodemailer = __importStar(__webpack_require__(74));
let MailService = MailService_1 = class MailService {
    constructor(configService) {
        this.configService = configService;
        this.logger = new common_1.Logger(MailService_1.name);
        const mailHost = this.configService.get('MAIL_HOST');
        const mailPort = this.configService.get('MAIL_PORT');
        const mailUser = this.configService.get('MAIL_USER');
        const mailPass = this.configService.get('MAIL_PASSWORD');
        this.mailFromName = this.configService.get('MAIL_FROM_NAME', 'OBTP System');
        this.mailFromAddress =
            this.configService.get('MAIL_FROM_ADDRESS') || '';
        if (!mailHost || !mailUser || !mailPass || !this.mailFromAddress) {
            this.logger.error('Mail Configuration is incomplete.');
            throw new common_1.InternalServerErrorException('Mail Service improperly configured.');
        }
        this.transporter = nodemailer.createTransport({
            host: mailHost,
            port: mailPort,
            secure: this.configService.get('MAIL_SECURE') === 'true',
            auth: { user: mailUser, pass: mailPass },
        });
        this.transporter.verify((err) => {
            if (err)
                this.logger.error('Mail transporter verification failed:', err);
            else
                this.logger.log('Mail transporter ready.');
        });
    }
    async sendMail(to, subject, html) {
        try {
            const info = await this.transporter.sendMail({
                from: `"${this.mailFromName}" <${this.mailFromAddress}>`,
                to,
                subject,
                html,
            });
            this.logger.log(`Email sent to ${to} | ID: ${info.messageId}`);
        }
        catch (error) {
            this.logger.error(`Failed to send email to ${to}`, error);
        }
    }
    async sendVerificationEmail(payload) {
        const apiBaseUrl = this.configService.getOrThrow('API_BASE_URL');
        const verifyTokenUrl = `${apiBaseUrl}/auth/verify-email-redirect?token=${payload.token}`;
        const context = {
            appName: this.mailFromName,
            verifyTokenUrl,
            expireText: this.configService.get('EMAIL_VERIFICATION_TOKEN_EXPIRES_IN_TEXT', '24 giờ'),
        };
        const { subject, html } = (0, business_logic_1.generateVerificationEmail)(payload.name, context);
        await this.sendMail(payload.email, subject, html);
    }
    async sendPasswordResetEmail(payload) {
        const apiBaseUrl = this.configService.getOrThrow('API_BASE_URL');
        const resetUrl = `${apiBaseUrl}/auth/reset-password-redirect?token=${payload.token}`;
        const context = {
            appName: this.mailFromName,
            resetPasswordUrl: resetUrl,
            expireText: '1 giờ',
        };
        const { subject, html } = (0, business_logic_1.generatePasswordResetEmail)(payload.name, context);
        await this.sendMail(payload.email, subject, html);
    }
    async sendBookingConfirmationEmail(payload) {
        const { subject, html } = (0, business_logic_1.generateBookingSuccessEmail)(payload, this.mailFromName);
        await this.sendMail(payload.email, subject, html);
    }
    async sendCompanyAdminActivationEmail(payload) {
        const clientUrl = this.configService.get('CLIENT_URL', 'http://localhost:5173');
        const activationUrl = `${clientUrl}/activate-account?token=${payload.token}`;
        const context = {
            appName: this.mailFromName,
            verifyTokenUrl: activationUrl,
        };
        const { subject, html } = (0, business_logic_1.generateCompanyAdminActivationEmail)(payload.name, context);
        await this.sendMail(payload.email, subject, html);
    }
    async sendCompanyAdminPromotionEmail(payload) {
        const clientUrl = this.configService.get('CLIENT_URL', 'http://localhost:5173');
        const context = {
            appName: this.mailFromName,
            loginUrl: `${clientUrl}/login`,
        };
        const { subject, html } = (0, business_logic_1.generateCompanyAdminPromotionEmail)(payload.name, payload.companyName, context);
        await this.sendMail(payload.email, subject, html);
    }
};
exports.MailService = MailService;
exports.MailService = MailService = MailService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _a : Object])
], MailService);


/***/ }),
/* 74 */
/***/ ((module) => {

"use strict";
module.exports = require("nodemailer");

/***/ }),
/* 75 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CompaniesController = void 0;
const common_1 = __webpack_require__(1);
const sharedTypes = __importStar(__webpack_require__(32));
const validation_1 = __webpack_require__(47);
const jwt_auth_guard_1 = __webpack_require__(63);
const roles_guard_1 = __webpack_require__(65);
const roles_decorator_1 = __webpack_require__(66);
const zod_validation_pipe_1 = __webpack_require__(67);
const companies_service_1 = __webpack_require__(76);
let CompaniesController = class CompaniesController {
    constructor(companiesService) {
        this.companiesService = companiesService;
    }
    create(payload) {
        return this.companiesService.create(payload);
    }
    findAll() {
        return this.companiesService.findAllWithStats();
    }
    getMyCompany(req) {
        const { companyId } = req.user;
        if (!companyId) {
            throw new common_1.ForbiddenException('Tài khoản này chưa liên kết với nhà xe nào.');
        }
        return this.companiesService.findOne(companyId);
    }
    async findOne(id, req) {
        const { roles, companyId } = req.user;
        if (roles.includes(sharedTypes.UserRole.COMPANY_ADMIN)) {
            if (!companyId || companyId !== id) {
                throw new common_1.ForbiddenException('Bạn chỉ xem được công ty của mình.');
            }
        }
        return this.companiesService.findOne(id);
    }
    async update(id, payload, req) {
        const { roles, companyId } = req.user;
        if (roles.includes(sharedTypes.UserRole.COMPANY_ADMIN)) {
            if (!companyId || companyId !== id) {
                throw new common_1.ForbiddenException('Bạn chỉ được sửa công ty của mình.');
            }
        }
        return this.companiesService.update(id, payload);
    }
    remove(id) {
        return this.companiesService.remove(id);
    }
};
exports.CompaniesController = CompaniesController;
__decorate([
    (0, common_1.Post)(),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.ADMIN),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.createCompanySchema)),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof sharedTypes !== "undefined" && sharedTypes.CreateCompanyPayload) === "function" ? _b : Object]),
    __metadata("design:returntype", void 0)
], CompaniesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.ADMIN),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CompaniesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('my-company'),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.COMPANY_ADMIN),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], CompaniesController.prototype, "getMyCompany", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.ADMIN, sharedTypes.UserRole.COMPANY_ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], CompaniesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.ADMIN, sharedTypes.UserRole.COMPANY_ADMIN),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.updateCompanySchema)),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_c = typeof sharedTypes !== "undefined" && sharedTypes.UpdateCompanyPayload) === "function" ? _c : Object, Object]),
    __metadata("design:returntype", Promise)
], CompaniesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CompaniesController.prototype, "remove", null);
exports.CompaniesController = CompaniesController = __decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, common_1.Controller)('companies'),
    __metadata("design:paramtypes", [typeof (_a = typeof companies_service_1.CompaniesService !== "undefined" && companies_service_1.CompaniesService) === "function" ? _a : Object])
], CompaniesController);


/***/ }),
/* 76 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CompaniesService = void 0;
const common_1 = __webpack_require__(1);
const mail_service_1 = __webpack_require__(73);
const users_service_1 = __webpack_require__(77);
const companies_repository_1 = __webpack_require__(84);
let CompaniesService = class CompaniesService {
    constructor(repo, usersService, mailService) {
        this.repo = repo;
        this.usersService = usersService;
        this.mailService = mailService;
    }
    async create(payload) {
        const existsByName = await this.repo.findOne({ name: payload.name });
        if (existsByName) {
            throw new common_1.ConflictException(`Nhà xe "${payload.name}" đã tồn tại.`);
        }
        const code = payload.code.toUpperCase();
        const existsByCode = await this.repo.findOne({ code });
        if (existsByCode) {
            throw new common_1.ConflictException(`Mã nhà xe "${code}" đã tồn tại.`);
        }
        const { adminName, adminEmail, adminPhone, ...companyInfo } = payload;
        const savedCompany = await this.repo.create({ ...companyInfo, code });
        try {
            const { user: adminAccount, isNew } = await this.usersService.createOrPromoteCompanyAdmin({
                name: adminName,
                email: adminEmail,
                phone: adminPhone,
                companyId: savedCompany.id,
            });
            if (isNew) {
                if (!adminAccount.accountActivationToken) {
                    throw new common_1.InternalServerErrorException('Lỗi: Không tạo được token kích hoạt.');
                }
                await this.mailService.sendCompanyAdminActivationEmail({
                    email: adminAccount.email,
                    name: adminAccount.name,
                    token: adminAccount.accountActivationToken,
                });
            }
            else {
                await this.mailService.sendCompanyAdminPromotionEmail({
                    email: adminAccount.email,
                    name: adminAccount.name,
                    companyName: savedCompany.name,
                });
            }
            return savedCompany;
        }
        catch (error) {
            await this.repo.delete(savedCompany.id).catch((deleteError) => {
                console.error('Failed to delete company after user creation error:', deleteError);
            });
            throw error;
        }
    }
    async findAll() {
        return this.repo.findAll();
    }
    async findAllWithStats() {
        return this.repo.getCompanyStats();
    }
    async findOne(id) {
        const company = await this.repo.findById(id);
        if (!company) {
            throw new common_1.NotFoundException(`Không tìm thấy nhà xe ID: ${id}`);
        }
        return company;
    }
    async update(id, payload) {
        const existing = await this.findOne(id);
        if (payload.name && payload.name.trim().toLowerCase() !== existing.name.toLowerCase()) {
            const duplicateName = await this.repo.findOne({ name: payload.name.trim() });
            if (duplicateName && duplicateName.id.toString() !== id) {
                throw new common_1.ConflictException(`Tên nhà xe "${payload.name}" đã tồn tại.`);
            }
        }
        if (payload.code && payload.code.trim().toUpperCase() !== existing.code.toUpperCase()) {
            const newCode = payload.code.trim().toUpperCase();
            const duplicateCode = await this.repo.findOne({ code: newCode });
            if (duplicateCode && duplicateCode.id.toString() !== id) {
                throw new common_1.ConflictException(`Mã nhà xe "${newCode}" đã tồn tại.`);
            }
            payload.code = newCode;
        }
        if (payload.email !== undefined) {
            if (!payload.email || payload.email.trim() === '') {
                throw new common_1.BadRequestException('Email công ty không được để trống');
            }
            if (payload.email.trim().toLowerCase() !== existing.email?.toLowerCase()) {
                const duplicateCompanyEmail = await this.repo.findOne({
                    email: payload.email.trim().toLowerCase()
                });
                if (duplicateCompanyEmail && duplicateCompanyEmail.id.toString() !== id) {
                    throw new common_1.ConflictException(`Email "${payload.email}" đã được sử dụng bởi công ty khác.`);
                }
                const existingUserByEmail = await this.usersService.findOneByEmail(payload.email.trim().toLowerCase());
                if (existingUserByEmail) {
                    throw new common_1.ConflictException(`Email "${payload.email}" đã được sử dụng bởi người dùng khác trong hệ thống.`);
                }
            }
            payload.email = payload.email.trim().toLowerCase();
        }
        if (payload.phone !== undefined) {
            if (!payload.phone || payload.phone.trim() === '') {
                throw new common_1.BadRequestException('Số điện thoại công ty không được để trống');
            }
            if (payload.phone.trim() !== existing.phone) {
                const duplicateCompanyPhone = await this.repo.findOne({
                    phone: payload.phone.trim()
                });
                if (duplicateCompanyPhone && duplicateCompanyPhone.id.toString() !== id) {
                    throw new common_1.ConflictException(`Số điện thoại "${payload.phone}" đã được sử dụng bởi công ty khác.`);
                }
                const existingUserByPhone = await this.usersService.findOneByPhone(payload.phone.trim());
                if (existingUserByPhone) {
                    throw new common_1.ConflictException(`Số điện thoại "${payload.phone}" đã được sử dụng bởi người dùng khác trong hệ thống.`);
                }
            }
            payload.phone = payload.phone.trim();
        }
        const updated = await this.repo.update(id, payload);
        if (!updated)
            throw new common_1.NotFoundException('Lỗi cập nhật nhà xe');
        return updated;
    }
    async remove(id) {
        const existing = await this.repo.findById(id);
        if (!existing)
            throw new common_1.NotFoundException(`Nhà xe không tồn tại`);
        await this.repo.delete(id);
    }
};
exports.CompaniesService = CompaniesService;
exports.CompaniesService = CompaniesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof companies_repository_1.CompaniesRepository !== "undefined" && companies_repository_1.CompaniesRepository) === "function" ? _a : Object, typeof (_b = typeof users_service_1.UsersService !== "undefined" && users_service_1.UsersService) === "function" ? _b : Object, typeof (_c = typeof mail_service_1.MailService !== "undefined" && mail_service_1.MailService) === "function" ? _c : Object])
], CompaniesService);


/***/ }),
/* 77 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UsersService = void 0;
const common_1 = __webpack_require__(1);
const business_logic_1 = __webpack_require__(16);
const shared_types_1 = __webpack_require__(32);
const mongoose_1 = __webpack_require__(62);
const bookings_repository_1 = __webpack_require__(78);
const users_repository_1 = __webpack_require__(83);
let UsersService = class UsersService {
    constructor(usersRepository, bookingsRepository) {
        this.usersRepository = usersRepository;
        this.bookingsRepository = bookingsRepository;
    }
    async findById(id) {
        if (!mongoose_1.Types.ObjectId.isValid(id))
            return null;
        return this.usersRepository.findById(id);
    }
    async findOneByEmail(email) {
        return this.usersRepository.findOneByEmailWithPassword(email);
    }
    async findOneByPhone(phone) {
        return this.usersRepository.findOneByPhoneWithPassword(phone);
    }
    sanitizeUser(user) {
        return (0, business_logic_1.sanitizeUser)(user);
    }
    async create(payload) {
        let finalHash = payload.passwordHash;
        if (!finalHash && payload.password) {
            finalHash = await (0, business_logic_1.hashPassword)(payload.password);
        }
        const docInput = {
            email: payload.email,
            phone: payload.phone,
            name: payload.name,
            passwordHash: finalHash,
            roles: payload.roles || (payload.role ? [payload.role] : [shared_types_1.UserRole.USER]),
            isEmailVerified: payload.isEmailVerified ?? false,
            emailVerificationToken: payload.emailVerificationToken,
            emailVerificationExpires: payload.emailVerificationExpires,
            accountActivationToken: payload.accountActivationToken,
            accountActivationExpires: payload.accountActivationExpires,
        };
        if (payload.companyId) {
            docInput.companyId = new mongoose_1.Types.ObjectId(payload.companyId);
        }
        return this.usersRepository.create(docInput);
    }
    async updateProfile(userId, payload) {
        const updatedUser = await this.usersRepository.update(userId, payload);
        if (!updatedUser)
            throw new common_1.NotFoundException('Người dùng không tồn tại');
        return (0, business_logic_1.sanitizeUser)(updatedUser);
    }
    async changePassword(userId, payload) {
        const user = await this.usersRepository.findByIdWithPassword(userId);
        if (!user)
            throw new common_1.NotFoundException('User not found');
        const isValid = await (0, business_logic_1.comparePassword)(payload.currentPassword, user.passwordHash);
        if (!isValid)
            throw new common_1.BadRequestException('Mật khẩu hiện tại không đúng');
        user.passwordHash = await (0, business_logic_1.hashPassword)(payload.newPassword);
        await this.usersRepository.save(user);
        return { message: 'Đổi mật khẩu thành công.' };
    }
    async updateLastLogin(id) {
        await this.usersRepository.update(id, { lastLoginDate: new Date() });
    }
    async updateVerificationInfo(userId, data) {
        await this.usersRepository.update(userId, {
            emailVerificationToken: data.token,
            emailVerificationExpires: data.expires,
        });
    }
    async findAllForAdmin() {
        const users = await this.usersRepository.findAll();
        return users.map((user) => (0, business_logic_1.sanitizeUser)(user));
    }
    async updateUserStatus(userId, isBanned) {
        const updated = await this.usersRepository.update(userId, { isBanned });
        if (!updated)
            throw new common_1.NotFoundException('User not found');
        return (0, business_logic_1.sanitizeUser)(updated);
    }
    async setResetToken(userId, token, expires) {
        await this.usersRepository.update(userId, {
            passwordResetToken: token,
            passwordResetExpires: expires,
        });
    }
    async resetPasswordWithToken(token, passwordHash) {
        const user = await this.usersRepository.findOne({
            passwordResetToken: token,
            passwordResetExpires: { $gt: new Date() },
        });
        if (!user)
            return false;
        user.passwordHash = passwordHash;
        user.passwordResetToken = undefined;
        user.passwordResetExpires = undefined;
        await this.usersRepository.save(user);
        return true;
    }
    async verifyEmailToken(token) {
        const user = await this.usersRepository.findOne({
            emailVerificationToken: token,
            emailVerificationExpires: { $gt: new Date() },
        });
        if (!user)
            return null;
        user.isEmailVerified = true;
        user.emailVerificationToken = undefined;
        user.emailVerificationExpires = undefined;
        return this.usersRepository.save(user);
    }
    async createOrPromoteCompanyAdmin(payload) {
        let user = await this.usersRepository.findOne({ email: payload.email });
        let isNew = false;
        if (user) {
            if (!user.roles.includes(shared_types_1.UserRole.COMPANY_ADMIN)) {
                user.roles.push(shared_types_1.UserRole.COMPANY_ADMIN);
            }
            user.companyId = new mongoose_1.Types.ObjectId(payload.companyId);
            await this.usersRepository.save(user);
        }
        else {
            isNew = true;
            const activationToken = (0, business_logic_1.generateRandomToken)();
            user = await this.usersRepository.create({
                email: payload.email,
                name: payload.name,
                phone: payload.phone,
                companyId: new mongoose_1.Types.ObjectId(payload.companyId),
                roles: [shared_types_1.UserRole.COMPANY_ADMIN],
                isEmailVerified: false,
                passwordHash: 'temp_placeholder_hash',
                accountActivationToken: activationToken,
                accountActivationExpires: new Date(Date.now() + business_logic_1.AUTH_CONSTANTS.DEFAULTS.EMAIL_VERIFICATION_EXPIRATION_MS),
            });
        }
        return { user: user, isNew };
    }
    async findOneByActivationToken(token) {
        const user = await this.usersRepository.findOne({
            accountActivationToken: token,
            accountActivationExpires: { $gt: new Date() },
        });
        if (user) {
            await user.populate('companyId', 'name');
        }
        return user;
    }
    async save(user) {
        return this.usersRepository.save(user);
    }
    async findOneByResetToken(token) {
        return this.usersRepository.findOne({
            passwordResetToken: token,
            passwordResetExpires: { $gt: new Date() },
        });
    }
    async remove(id) {
        await this.usersRepository.update(id, { isBanned: true });
    }
    async findUserBookings(userId) {
        return this.bookingsRepository.findByUserId(userId);
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)((0, common_1.forwardRef)(() => bookings_repository_1.BookingsRepository))),
    __metadata("design:paramtypes", [typeof (_a = typeof users_repository_1.UsersRepository !== "undefined" && users_repository_1.UsersRepository) === "function" ? _a : Object, typeof (_b = typeof bookings_repository_1.BookingsRepository !== "undefined" && bookings_repository_1.BookingsRepository) === "function" ? _b : Object])
], UsersService);


/***/ }),
/* 78 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.BookingsRepository = void 0;
const common_1 = __webpack_require__(1);
const mongoose_1 = __webpack_require__(6);
const shared_types_1 = __webpack_require__(32);
const mongoose_2 = __webpack_require__(62);
const booking_schema_1 = __webpack_require__(79);
let BookingsRepository = class BookingsRepository {
    constructor(bookingModel) {
        this.bookingModel = bookingModel;
    }
    async create(doc, session) {
        const newBooking = new this.bookingModel(doc);
        return newBooking.save({ session });
    }
    async findByCompanyId(companyId) {
        const companyObjectId = typeof companyId === 'string' ? new mongoose_2.Types.ObjectId(companyId) : companyId;
        return this.bookingModel
            .find({ companyId: companyObjectId })
            .populate({
            path: 'tripId',
            select: 'departureTime route vehicleId',
            populate: [
                { path: 'route.fromLocationId', select: 'name fullAddress' },
                { path: 'route.toLocationId', select: 'name fullAddress' },
                { path: 'vehicleId', select: 'licensePlate' },
            ],
        })
            .sort({ createdAt: -1 })
            .exec();
    }
    async findById(id, session) {
        return this.bookingModel
            .findById(id)
            .session(session || null)
            .exec();
    }
    async findByIdWithDetails(id, session) {
        return this.bookingModel
            .findById(id)
            .session(session || null)
            .populate({
            path: 'tripId',
            select: 'route departureTime vehicleId companyId status',
            populate: [
                { path: 'companyId', select: 'name logoUrl' },
                { path: 'route.fromLocationId', select: 'name fullAddress province' },
                { path: 'route.toLocationId', select: 'name fullAddress province' },
                { path: 'vehicleId', select: 'licensePlate' },
            ],
        })
            .populate({ path: 'checkedInByDriverId', select: 'name phone email' })
            .exec();
    }
    async findOne(filter) {
        return this.bookingModel.findOne(filter).exec();
    }
    async save(booking, session) {
        return booking.save({ session });
    }
    async findForLookup(filter) {
        return this.bookingModel
            .findOne(filter)
            .populate({
            path: 'tripId',
            select: 'route departureTime vehicleId companyId',
            populate: [
                { path: 'companyId', select: 'name logoUrl' },
                { path: 'route.fromLocationId', select: 'name fullAddress province' },
                { path: 'route.toLocationId', select: 'name fullAddress province' },
            ],
        })
            .select('-paymentGatewayTransactionId -paymentOrderCode')
            .exec();
    }
    async findByUserId(userId) {
        const userObjectId = typeof userId === 'string' ? new mongoose_2.Types.ObjectId(userId) : userId;
        return this.bookingModel
            .find({ userId: userObjectId })
            .populate({
            path: 'tripId',
            select: 'departureTime route companyId status',
            populate: [
                { path: 'route.fromLocationId', select: 'name fullAddress' },
                { path: 'route.toLocationId', select: 'name fullAddress' },
                { path: 'companyId', select: 'name logoUrl' },
            ],
        })
            .sort({ createdAt: -1 })
            .exec();
    }
    async findByCodeOrId(identifier) {
        const isId = mongoose_2.Types.ObjectId.isValid(identifier);
        const query = isId
            ? {
                $or: [
                    { _id: new mongoose_2.Types.ObjectId(identifier) },
                    { ticketCode: identifier },
                ],
            }
            : { ticketCode: identifier };
        return this.findForLookup(query);
    }
    async deleteById(id) {
        await this.bookingModel.findByIdAndDelete(id).exec();
    }
    async getPopularRoutes(limit = 5) {
        const ninetyDaysAgo = new Date();
        ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);
        return this.bookingModel.aggregate([
            {
                $match: {
                    status: shared_types_1.BookingStatus.CONFIRMED,
                    createdAt: { $gte: ninetyDaysAgo },
                },
            },
            { $addFields: { tripObjectId: { $toObjectId: '$tripId' } } },
            {
                $lookup: {
                    from: 'trips',
                    localField: 'tripObjectId',
                    foreignField: '_id',
                    as: 'tripInfo',
                },
            },
            { $unwind: '$tripInfo' },
            {
                $addFields: {
                    'tripInfo.route.fromLocationObjectId': {
                        $toObjectId: '$tripInfo.route.fromLocationId',
                    },
                    'tripInfo.route.toLocationObjectId': {
                        $toObjectId: '$tripInfo.route.toLocationId',
                    },
                },
            },
            {
                $group: {
                    _id: {
                        from: '$tripInfo.route.fromLocationObjectId',
                        to: '$tripInfo.route.toLocationObjectId',
                    },
                    bookingCount: { $sum: 1 },
                },
            },
            { $sort: { bookingCount: -1 } },
            { $limit: limit },
            {
                $lookup: {
                    from: 'locations',
                    localField: '_id.from',
                    foreignField: '_id',
                    as: 'fromLocation',
                },
            },
            {
                $lookup: {
                    from: 'locations',
                    localField: '_id.to',
                    foreignField: '_id',
                    as: 'toLocation',
                },
            },
            { $unwind: '$fromLocation' },
            { $unwind: '$toLocation' },
            {
                $project: {
                    _id: 0,
                    fromLocation: '$fromLocation',
                    toLocation: '$toLocation',
                    bookingCount: 1,
                },
            },
        ]);
    }
    async findExpiredHolds(now = new Date(), limit = 200) {
        return this.bookingModel
            .find({
            status: shared_types_1.BookingStatus.HELD,
            heldUntil: { $exists: true, $lte: now },
        })
            .sort({ heldUntil: 1 })
            .limit(limit)
            .exec();
    }
};
exports.BookingsRepository = BookingsRepository;
exports.BookingsRepository = BookingsRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(booking_schema_1.BookingDefinition.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object])
], BookingsRepository);


/***/ }),
/* 79 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.BookingSchema = exports.BookingDefinition = exports.PassengerInfoSchema = exports.PassengerInfo = void 0;
const mongoose_1 = __webpack_require__(6);
const shared_types_1 = __webpack_require__(32);
const mongoose_2 = __webpack_require__(62);
const company_schema_1 = __webpack_require__(80);
const trip_schema_1 = __webpack_require__(81);
const user_schema_1 = __webpack_require__(82);
let PassengerInfo = class PassengerInfo {
};
exports.PassengerInfo = PassengerInfo;
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: true, trim: true }),
    __metadata("design:type", String)
], PassengerInfo.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: true, trim: true }),
    __metadata("design:type", String)
], PassengerInfo.prototype, "phone", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: true }),
    __metadata("design:type", String)
], PassengerInfo.prototype, "seatNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, required: true }),
    __metadata("design:type", Number)
], PassengerInfo.prototype, "price", void 0);
exports.PassengerInfo = PassengerInfo = __decorate([
    (0, mongoose_1.Schema)({})
], PassengerInfo);
exports.PassengerInfoSchema = mongoose_1.SchemaFactory.createForClass(PassengerInfo);
let BookingDefinition = class BookingDefinition {
};
exports.BookingDefinition = BookingDefinition;
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.Types.ObjectId,
        ref: user_schema_1.UserDefinition.name,
        index: true,
        required: false,
    }),
    __metadata("design:type", typeof (_a = typeof mongoose_2.Types !== "undefined" && mongoose_2.Types.ObjectId) === "function" ? _a : Object)
], BookingDefinition.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.Types.ObjectId,
        ref: trip_schema_1.TripDefinition.name,
        required: true,
        index: true,
    }),
    __metadata("design:type", typeof (_b = typeof mongoose_2.Types !== "undefined" && mongoose_2.Types.ObjectId) === "function" ? _b : Object)
], BookingDefinition.prototype, "tripId", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.Types.ObjectId,
        ref: company_schema_1.CompanyDefinition.name,
        required: true,
        index: true,
    }),
    __metadata("design:type", typeof (_c = typeof mongoose_2.Types !== "undefined" && mongoose_2.Types.ObjectId) === "function" ? _c : Object)
], BookingDefinition.prototype, "companyId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, default: Date.now, required: true }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], BookingDefinition.prototype, "bookingTime", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        required: true,
        enum: Object.values(shared_types_1.BookingStatus),
        default: shared_types_1.BookingStatus.PENDING,
        index: true,
    }),
    __metadata("design:type", typeof (_e = typeof shared_types_1.BookingStatus !== "undefined" && shared_types_1.BookingStatus) === "function" ? _e : Object)
], BookingDefinition.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date }),
    __metadata("design:type", typeof (_f = typeof Date !== "undefined" && Date) === "function" ? _f : Object)
], BookingDefinition.prototype, "heldUntil", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        required: true,
        enum: Object.values(shared_types_1.PaymentStatus),
        default: shared_types_1.PaymentStatus.PENDING,
    }),
    __metadata("design:type", typeof (_g = typeof shared_types_1.PaymentStatus !== "undefined" && shared_types_1.PaymentStatus) === "function" ? _g : Object)
], BookingDefinition.prototype, "paymentStatus", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], BookingDefinition.prototype, "paymentMethod", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, required: true, min: 0 }),
    __metadata("design:type", Number)
], BookingDefinition.prototype, "totalAmount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [exports.PassengerInfoSchema], required: true, default: [] }),
    __metadata("design:type", Array)
], BookingDefinition.prototype, "passengers", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: true, trim: true }),
    __metadata("design:type", String)
], BookingDefinition.prototype, "contactName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: true, trim: true }),
    __metadata("design:type", String)
], BookingDefinition.prototype, "contactPhone", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, trim: true, lowercase: true }),
    __metadata("design:type", String)
], BookingDefinition.prototype, "contactEmail", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, unique: true, sparse: true, index: true }),
    __metadata("design:type", String)
], BookingDefinition.prototype, "ticketCode", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, unique: true, sparse: true, index: true }),
    __metadata("design:type", Number)
], BookingDefinition.prototype, "paymentOrderCode", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, index: true }),
    __metadata("design:type", String)
], BookingDefinition.prototype, "paymentGatewayTransactionId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date }),
    __metadata("design:type", typeof (_h = typeof Date !== "undefined" && Date) === "function" ? _h : Object)
], BookingDefinition.prototype, "checkedInAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], BookingDefinition.prototype, "checkedInBy", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.Types.ObjectId,
        ref: user_schema_1.UserDefinition.name,
        required: false,
        index: true,
    }),
    __metadata("design:type", typeof (_j = typeof mongoose_2.Types !== "undefined" && mongoose_2.Types.ObjectId) === "function" ? _j : Object)
], BookingDefinition.prototype, "checkedInByDriverId", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.Types.ObjectId,
        ref: 'ReviewDefinition',
        required: false,
        index: true,
    }),
    __metadata("design:type", typeof (_k = typeof mongoose_2.Types !== "undefined" && mongoose_2.Types.ObjectId) === "function" ? _k : Object)
], BookingDefinition.prototype, "reviewId", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.Types.ObjectId,
        ref: 'ReviewDefinition',
        required: false,
        index: true,
    }),
    __metadata("design:type", typeof (_l = typeof mongoose_2.Types !== "undefined" && mongoose_2.Types.ObjectId) === "function" ? _l : Object)
], BookingDefinition.prototype, "driverReviewId", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", typeof (_m = typeof Date !== "undefined" && Date) === "function" ? _m : Object)
], BookingDefinition.prototype, "createdAt", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", typeof (_o = typeof Date !== "undefined" && Date) === "function" ? _o : Object)
], BookingDefinition.prototype, "updatedAt", void 0);
exports.BookingDefinition = BookingDefinition = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'bookings' })
], BookingDefinition);
exports.BookingSchema = mongoose_1.SchemaFactory.createForClass(BookingDefinition);
exports.BookingSchema.index({ contactPhone: 1, createdAt: -1 });


/***/ }),
/* 80 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CompanySchema = exports.CompanyDefinition = void 0;
const mongoose_1 = __webpack_require__(6);
const shared_types_1 = __webpack_require__(32);
let CompanyDefinition = class CompanyDefinition {
};
exports.CompanyDefinition = CompanyDefinition;
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: true, unique: true, trim: true }),
    __metadata("design:type", String)
], CompanyDefinition.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        required: true,
        unique: true,
        trim: true,
        uppercase: true,
    }),
    __metadata("design:type", String)
], CompanyDefinition.prototype, "code", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, trim: true }),
    __metadata("design:type", String)
], CompanyDefinition.prototype, "address", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, trim: true }),
    __metadata("design:type", String)
], CompanyDefinition.prototype, "phone", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, trim: true, lowercase: true }),
    __metadata("design:type", String)
], CompanyDefinition.prototype, "email", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, trim: true }),
    __metadata("design:type", String)
], CompanyDefinition.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, trim: true }),
    __metadata("design:type", String)
], CompanyDefinition.prototype, "logoUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        enum: shared_types_1.CompanyStatus,
        default: shared_types_1.CompanyStatus.ACTIVE,
        index: true,
    }),
    __metadata("design:type", typeof (_a = typeof shared_types_1.CompanyStatus !== "undefined" && shared_types_1.CompanyStatus) === "function" ? _a : Object)
], CompanyDefinition.prototype, "status", void 0);
exports.CompanyDefinition = CompanyDefinition = __decorate([
    (0, mongoose_1.Schema)({
        collection: 'companies',
        timestamps: true,
        toJSON: {
            virtuals: true,
            transform: (_, ret) => {
                delete ret._id;
                delete ret.__v;
            },
        },
    })
], CompanyDefinition);
exports.CompanySchema = mongoose_1.SchemaFactory.createForClass(CompanyDefinition);


/***/ }),
/* 81 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.TripSchema = exports.TripDefinition = void 0;
const mongoose_1 = __webpack_require__(6);
const shared_types_1 = __webpack_require__(32);
const mongoose_2 = __webpack_require__(62);
let TripDefinition = class TripDefinition {
};
exports.TripDefinition = TripDefinition;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Company', required: true }),
    __metadata("design:type", typeof (_a = typeof mongoose_2.Types !== "undefined" && mongoose_2.Types.ObjectId) === "function" ? _a : Object)
], TripDefinition.prototype, "companyId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Vehicle', required: true }),
    __metadata("design:type", typeof (_b = typeof mongoose_2.Types !== "undefined" && mongoose_2.Types.ObjectId) === "function" ? _b : Object)
], TripDefinition.prototype, "vehicleId", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: {
            fromLocationId: { type: mongoose_2.Types.ObjectId, ref: 'Location', required: true },
            toLocationId: { type: mongoose_2.Types.ObjectId, ref: 'Location', required: true },
            stops: [
                {
                    locationId: { type: mongoose_2.Types.ObjectId, ref: 'Location', required: true },
                    expectedArrivalTime: { type: Date, required: true },
                    expectedDepartureTime: Date,
                    status: {
                        type: String,
                        enum: shared_types_1.TripStopStatus,
                        default: shared_types_1.TripStopStatus.PENDING,
                    },
                },
            ],
            duration: Number,
            distance: Number,
            polyline: String,
        },
        required: true,
    }),
    __metadata("design:type", Object)
], TripDefinition.prototype, "route", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], TripDefinition.prototype, "departureTime", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], TripDefinition.prototype, "expectedArrivalTime", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, min: 0 }),
    __metadata("design:type", Number)
], TripDefinition.prototype, "price", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, enum: shared_types_1.TripStatus, default: shared_types_1.TripStatus.SCHEDULED }),
    __metadata("design:type", typeof (_e = typeof shared_types_1.TripStatus !== "undefined" && shared_types_1.TripStatus) === "function" ? _e : Object)
], TripDefinition.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)([
        {
            seatNumber: { type: String, required: true },
            status: { type: String, enum: shared_types_1.SeatStatus, default: shared_types_1.SeatStatus.AVAILABLE },
            floor: Number,
            bookingId: { type: mongoose_2.Types.ObjectId, ref: 'Booking' },
            position: {
                row: Number,
                col: Number,
                x: Number,
                y: Number,
            },
        },
    ]),
    __metadata("design:type", typeof (_f = typeof Array !== "undefined" && Array) === "function" ? _f : Object)
], TripDefinition.prototype, "seats", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], TripDefinition.prototype, "availableSeatsCount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], TripDefinition.prototype, "isRecurrenceTemplate", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], TripDefinition.prototype, "isRecurrenceActive", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Trip' }),
    __metadata("design:type", typeof (_g = typeof mongoose_2.Types !== "undefined" && mongoose_2.Types.ObjectId) === "function" ? _g : Object)
], TripDefinition.prototype, "recurrenceParentId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'UserDefinition' }),
    __metadata("design:type", typeof (_h = typeof mongoose_2.Types !== "undefined" && mongoose_2.Types.ObjectId) === "function" ? _h : Object)
], TripDefinition.prototype, "driverId", void 0);
__decorate([
    (0, mongoose_1.Prop)((0, mongoose_1.raw)({
        type: { type: String, enum: ['Point'], default: 'Point' },
        coordinates: { type: [Number] },
    })),
    __metadata("design:type", typeof (_j = typeof shared_types_1.GeoJsonPoint !== "undefined" && shared_types_1.GeoJsonPoint) === "function" ? _j : Object)
], TripDefinition.prototype, "currentLocation", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number }),
    __metadata("design:type", Number)
], TripDefinition.prototype, "currentHeading", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number }),
    __metadata("design:type", Number)
], TripDefinition.prototype, "currentSpeed", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date }),
    __metadata("design:type", typeof (_k = typeof Date !== "undefined" && Date) === "function" ? _k : Object)
], TripDefinition.prototype, "currentLocationUpdatedAt", void 0);
exports.TripDefinition = TripDefinition = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'trips' })
], TripDefinition);
exports.TripSchema = mongoose_1.SchemaFactory.createForClass(TripDefinition);
exports.TripSchema.index({ departureTime: 1, status: 1 });
exports.TripSchema.index({ 'route.fromLocationId': 1, 'route.toLocationId': 1 });
exports.TripSchema.index({ companyId: 1, departureTime: -1 });
exports.TripSchema.index({ recurrenceParentId: 1 });
if (process.env.NODE_ENV !== 'production') {
    exports.TripSchema.pre('find', function () {
        console.log('Mongoose Query:', this.getFilter());
    });
    exports.TripSchema.pre('findOne', function () {
        console.log('Mongoose FindOne:', this.getFilter());
    });
}


/***/ }),
/* 82 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UserSchema = exports.UserDefinition = void 0;
const mongoose_1 = __webpack_require__(6);
const shared_types_1 = __webpack_require__(32);
const mongoose_2 = __webpack_require__(62);
let UserDefinition = class UserDefinition {
};
exports.UserDefinition = UserDefinition;
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    }),
    __metadata("design:type", String)
], UserDefinition.prototype, "email", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: true, unique: true, trim: true }),
    __metadata("design:type", String)
], UserDefinition.prototype, "phone", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, select: false }),
    __metadata("design:type", String)
], UserDefinition.prototype, "passwordHash", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: true, trim: true }),
    __metadata("design:type", String)
], UserDefinition.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: [{ type: String, enum: [...Object.values(shared_types_1.UserRole), 'driver'] }],
        required: true,
        default: [shared_types_1.UserRole.USER],
    }),
    __metadata("design:type", Array)
], UserDefinition.prototype, "roles", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Company' }),
    __metadata("design:type", typeof (_a = typeof mongoose_2.Types !== "undefined" && mongoose_2.Types.ObjectId) === "function" ? _a : Object)
], UserDefinition.prototype, "companyId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: false }),
    __metadata("design:type", Boolean)
], UserDefinition.prototype, "isEmailVerified", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        select: false,
        index: true,
        unique: true,
        sparse: true,
    }),
    __metadata("design:type", String)
], UserDefinition.prototype, "emailVerificationToken", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, select: false }),
    __metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], UserDefinition.prototype, "emailVerificationExpires", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        select: false,
        index: true,
        unique: true,
        sparse: true,
    }),
    __metadata("design:type", String)
], UserDefinition.prototype, "accountActivationToken", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, select: false }),
    __metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], UserDefinition.prototype, "accountActivationExpires", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        select: false,
        index: true,
        unique: true,
        sparse: true,
    }),
    __metadata("design:type", String)
], UserDefinition.prototype, "passwordResetToken", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, select: false }),
    __metadata("design:type", typeof (_d = typeof Date !== "undefined" && Date) === "function" ? _d : Object)
], UserDefinition.prototype, "passwordResetExpires", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, select: false }),
    __metadata("design:type", typeof (_e = typeof Date !== "undefined" && Date) === "function" ? _e : Object)
], UserDefinition.prototype, "lastLoginDate", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: false }),
    __metadata("design:type", Boolean)
], UserDefinition.prototype, "isBanned", void 0);
exports.UserDefinition = UserDefinition = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'users' })
], UserDefinition);
exports.UserSchema = mongoose_1.SchemaFactory.createForClass(UserDefinition);
exports.UserSchema.index({ accountActivationExpires: 1 }, {
    expireAfterSeconds: 0,
    partialFilterExpression: { passwordHash: { $exists: false } },
});


/***/ }),
/* 83 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UsersRepository = void 0;
const common_1 = __webpack_require__(1);
const mongoose_1 = __webpack_require__(6);
const mongoose_2 = __webpack_require__(62);
const user_schema_1 = __webpack_require__(82);
let UsersRepository = class UsersRepository {
    constructor(userModel) {
        this.userModel = userModel;
    }
    async create(userData) {
        const newUser = new this.userModel(userData);
        return newUser.save();
    }
    async findById(id) {
        if (!mongoose_2.Types.ObjectId.isValid(id.toString()))
            return null;
        return this.userModel.findById(id).exec();
    }
    async findByIdWithPassword(id) {
        return this.userModel.findById(id).select('+passwordHash').exec();
    }
    async findOneByEmail(email) {
        return this.userModel.findOne({ email }).exec();
    }
    async findOneByEmailWithPassword(email) {
        return this.userModel.findOne({ email }).select('+passwordHash').exec();
    }
    async findOneByPhoneWithPassword(phone) {
        return this.userModel.findOne({ phone }).select('+passwordHash').exec();
    }
    async findOne(filter) {
        return this.userModel.findOne(filter).exec();
    }
    async update(id, updateData) {
        return this.userModel
            .findByIdAndUpdate(id, updateData, { new: true })
            .exec();
    }
    async save(user) {
        return user.save();
    }
    async findAll() {
        return this.userModel.find().exec();
    }
    async delete(id) {
        return this.userModel.findByIdAndDelete(id).exec();
    }
    async findMany(filter) {
        return this.userModel.find(filter).sort({ createdAt: -1 }).exec();
    }
};
exports.UsersRepository = UsersRepository;
exports.UsersRepository = UsersRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(user_schema_1.UserDefinition.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object])
], UsersRepository);


/***/ }),
/* 84 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CompaniesRepository = void 0;
const common_1 = __webpack_require__(1);
const mongoose_1 = __webpack_require__(6);
const mongoose_2 = __webpack_require__(62);
const company_schema_1 = __webpack_require__(80);
let CompaniesRepository = class CompaniesRepository {
    constructor(companyModel) {
        this.companyModel = companyModel;
    }
    async create(doc) {
        const newCompany = new this.companyModel(doc);
        return (await newCompany.save());
    }
    async findOne(filter) {
        return this.companyModel
            .findOne(filter)
            .exec();
    }
    async findById(id) {
        return this.companyModel.findById(id).exec();
    }
    async findAll() {
        return this.companyModel.find().exec();
    }
    async update(id, updateData) {
        return this.companyModel
            .findByIdAndUpdate(id, { $set: updateData }, { new: true })
            .exec();
    }
    async delete(id) {
        return this.companyModel
            .findByIdAndDelete(id)
            .exec();
    }
    async getCompanyStats() {
        const rawResult = await this.companyModel.aggregate([
            {
                $lookup: {
                    from: 'trips',
                    localField: '_id',
                    foreignField: 'companyId',
                    as: 'trips',
                },
            },
            {
                $lookup: {
                    from: 'bookings',
                    localField: '_id',
                    foreignField: 'companyId',
                    pipeline: [{ $match: { status: 'confirmed' } }],
                    as: 'bookings',
                },
            },
            {
                $lookup: {
                    from: 'reviews',
                    localField: '_id',
                    foreignField: 'companyId',
                    as: 'reviews',
                },
            },
            {
                $project: {
                    name: 1,
                    code: 1,
                    logoUrl: 1,
                    email: 1,
                    phone: 1,
                    address: 1,
                    status: 1,
                    description: 1,
                    createdAt: 1,
                    updatedAt: 1,
                    totalTrips: { $size: '$trips' },
                    totalRevenue: { $sum: '$bookings.totalAmount' },
                    averageRating: { $avg: '$reviews.rating' },
                },
            },
        ]);
        return rawResult.map((item) => ({
            ...item,
            id: item._id.toString(),
        }));
    }
};
exports.CompaniesRepository = CompaniesRepository;
exports.CompaniesRepository = CompaniesRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(company_schema_1.CompanyDefinition.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object])
], CompaniesRepository);


/***/ }),
/* 85 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.VehicleSchema = exports.VehicleDefinition = void 0;
const mongoose_1 = __webpack_require__(6);
const sharedTypes = __importStar(__webpack_require__(32));
const mongoose_2 = __webpack_require__(62);
let VehicleDefinition = class VehicleDefinition {
};
exports.VehicleDefinition = VehicleDefinition;
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.Types.ObjectId,
        ref: 'CompanyDefinition',
        required: true,
        index: true,
    }),
    __metadata("design:type", typeof (_a = typeof mongoose_2.Types !== "undefined" && mongoose_2.Types.ObjectId) === "function" ? _a : Object)
], VehicleDefinition.prototype, "companyId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: true, trim: true, uppercase: true }),
    __metadata("design:type", String)
], VehicleDefinition.prototype, "vehicleNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: true, trim: true }),
    __metadata("design:type", String)
], VehicleDefinition.prototype, "type", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, trim: true }),
    __metadata("design:type", String)
], VehicleDefinition.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        enum: Object.values(sharedTypes.VehicleStatus),
        default: sharedTypes.VehicleStatus.ACTIVE,
        index: true,
    }),
    __metadata("design:type", typeof (_b = typeof sharedTypes !== "undefined" && sharedTypes.VehicleStatus) === "function" ? _b : Object)
], VehicleDefinition.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, required: true, min: 1, default: 1 }),
    __metadata("design:type", Number)
], VehicleDefinition.prototype, "floors", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, required: true, min: 1 }),
    __metadata("design:type", Number)
], VehicleDefinition.prototype, "seatColumns", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, required: true, min: 1 }),
    __metadata("design:type", Number)
], VehicleDefinition.prototype, "seatRows", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [Number], required: true, default: [] }),
    __metadata("design:type", Array)
], VehicleDefinition.prototype, "aislePositions", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, required: true, min: 1 }),
    __metadata("design:type", Number)
], VehicleDefinition.prototype, "totalSeats", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", typeof (_c = typeof sharedTypes !== "undefined" && sharedTypes.SeatMap) === "function" ? _c : Object)
], VehicleDefinition.prototype, "seatMap", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", typeof (_d = typeof sharedTypes !== "undefined" && sharedTypes.SeatMap) === "function" ? _d : Object)
], VehicleDefinition.prototype, "seatMapFloor2", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [Number], required: false, default: [] }),
    __metadata("design:type", Array)
], VehicleDefinition.prototype, "fullRows", void 0);
exports.VehicleDefinition = VehicleDefinition = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'vehicles' })
], VehicleDefinition);
exports.VehicleSchema = mongoose_1.SchemaFactory.createForClass(VehicleDefinition);
exports.VehicleSchema.index({ companyId: 1, vehicleNumber: 1 }, { unique: true });


/***/ }),
/* 86 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.VehiclesModule = void 0;
const common_1 = __webpack_require__(1);
const mongoose_1 = __webpack_require__(6);
const trips_module_1 = __webpack_require__(44);
const vehicle_schema_1 = __webpack_require__(85);
const vehicles_controller_1 = __webpack_require__(87);
const vehicles_repository_1 = __webpack_require__(97);
const vehicles_service_1 = __webpack_require__(89);
let VehiclesModule = class VehiclesModule {
};
exports.VehiclesModule = VehiclesModule;
exports.VehiclesModule = VehiclesModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: vehicle_schema_1.VehicleDefinition.name, schema: vehicle_schema_1.VehicleSchema },
            ]),
            (0, common_1.forwardRef)(() => trips_module_1.TripsModule),
        ],
        controllers: [vehicles_controller_1.VehiclesController],
        providers: [vehicles_service_1.VehiclesService, vehicles_repository_1.VehiclesRepository],
        exports: [vehicles_service_1.VehiclesService],
    })
], VehiclesModule);


/***/ }),
/* 87 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d, _e, _f, _g, _h;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.VehiclesController = void 0;
const common_1 = __webpack_require__(1);
const sharedTypes = __importStar(__webpack_require__(32));
const validation_1 = __webpack_require__(47);
const jwt_auth_guard_1 = __webpack_require__(63);
const roles_guard_1 = __webpack_require__(65);
const current_user_decorator_1 = __webpack_require__(88);
const roles_decorator_1 = __webpack_require__(66);
const zod_validation_pipe_1 = __webpack_require__(67);
const vehicles_service_1 = __webpack_require__(89);
let VehiclesController = class VehiclesController {
    constructor(vehiclesService) {
        this.vehiclesService = vehiclesService;
    }
    async create(user, payload) {
        if (user.roles.includes(sharedTypes.UserRole.COMPANY_ADMIN)) {
            if (!user.companyId || payload.companyId !== user.companyId) {
                throw new common_1.ForbiddenException('Chỉ được tạo xe cho công ty của mình.');
            }
        }
        return this.vehiclesService.create(payload);
    }
    async findAll(user, filterCompanyId) {
        let targetCompanyId = filterCompanyId;
        if (user.roles.includes(sharedTypes.UserRole.COMPANY_ADMIN)) {
            if (!user.companyId)
                throw new common_1.ForbiddenException('User chưa liên kết công ty.');
            targetCompanyId = user.companyId;
        }
        return this.vehiclesService.findAll(targetCompanyId);
    }
    async findOne(user, id) {
        const vehicle = await this.vehiclesService.findOne(id);
        if (user.roles.includes(sharedTypes.UserRole.COMPANY_ADMIN)) {
            if (vehicle.companyId?.toString() !== user.companyId) {
                throw new common_1.ForbiddenException('Không có quyền xem xe của công ty khác.');
            }
        }
        return vehicle;
    }
    async update(user, id, payload) {
        const vehicle = await this.vehiclesService.findOne(id);
        if (user.roles.includes(sharedTypes.UserRole.COMPANY_ADMIN)) {
            const vehicleCompanyId = vehicle.companyId._id?.toString() ||
                vehicle.companyId.toString();
            if (vehicleCompanyId !== user.companyId) {
                throw new common_1.ForbiddenException('Không có quyền sửa xe công ty khác.');
            }
        }
        return this.vehiclesService.update(id, payload);
    }
    async remove(user, id) {
        const vehicle = await this.vehiclesService.findOne(id);
        if (user.roles.includes(sharedTypes.UserRole.COMPANY_ADMIN)) {
            const vehicleCompanyId = vehicle.companyId._id?.toString() ||
                vehicle.companyId.toString();
            if (vehicleCompanyId !== user.companyId) {
                throw new common_1.ForbiddenException('Bạn không có quyền tác động lên xe của nhà xe khác');
            }
        }
        return this.vehiclesService.remove(id);
    }
};
exports.VehiclesController = VehiclesController;
__decorate([
    (0, common_1.Post)(),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.ADMIN, sharedTypes.UserRole.COMPANY_ADMIN),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.CreateVehicleSchema)),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _b : Object, typeof (_c = typeof sharedTypes !== "undefined" && sharedTypes.CreateVehiclePayload) === "function" ? _c : Object]),
    __metadata("design:returntype", Promise)
], VehiclesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.ADMIN, sharedTypes.UserRole.COMPANY_ADMIN),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Query)('companyId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_d = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _d : Object, String]),
    __metadata("design:returntype", Promise)
], VehiclesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.ADMIN, sharedTypes.UserRole.COMPANY_ADMIN),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_e = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _e : Object, String]),
    __metadata("design:returntype", Promise)
], VehiclesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.ADMIN, sharedTypes.UserRole.COMPANY_ADMIN),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.UpdateVehicleSchema)),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_f = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _f : Object, String, typeof (_g = typeof sharedTypes !== "undefined" && sharedTypes.UpdateVehiclePayload) === "function" ? _g : Object]),
    __metadata("design:returntype", Promise)
], VehiclesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.ADMIN, sharedTypes.UserRole.COMPANY_ADMIN),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_h = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _h : Object, String]),
    __metadata("design:returntype", Promise)
], VehiclesController.prototype, "remove", null);
exports.VehiclesController = VehiclesController = __decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, common_1.Controller)('vehicles'),
    __metadata("design:paramtypes", [typeof (_a = typeof vehicles_service_1.VehiclesService !== "undefined" && vehicles_service_1.VehiclesService) === "function" ? _a : Object])
], VehiclesController);


/***/ }),
/* 88 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {

"use strict";

Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CurrentUser = void 0;
const common_1 = __webpack_require__(1);
exports.CurrentUser = (0, common_1.createParamDecorator)((data, ctx) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
});


/***/ }),
/* 89 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.VehiclesService = void 0;
const common_1 = __webpack_require__(1);
const mongoose_1 = __webpack_require__(62);
const shared_types_1 = __webpack_require__(32);
const business_logic_1 = __webpack_require__(16);
const trips_service_1 = __webpack_require__(90);
const vehicles_repository_1 = __webpack_require__(97);
let VehiclesService = class VehiclesService {
    constructor(vehiclesRepository, tripsService) {
        this.vehiclesRepository = vehiclesRepository;
        this.tripsService = tripsService;
    }
    async create(payload) {
        const configResult = (0, business_logic_1.calculateVehicleConfig)(payload.seatRows, payload.seatColumns, payload.aislePositions || [], payload.floors, payload.fullRows || []);
        return this.vehiclesRepository.create({
            ...payload,
            companyId: new mongoose_1.Types.ObjectId(payload.companyId),
            vehicleNumber: payload.vehicleNumber.toUpperCase(),
            totalSeats: configResult.totalSeats,
            seatMap: configResult.seatMapFloor1,
            seatMapFloor2: configResult.seatMapFloor2,
            aislePositions: payload.aislePositions || [],
            fullRows: payload.fullRows || [],
        });
    }
    async findAll(companyId) {
        const filter = {};
        if (companyId) {
            if (!mongoose_1.Types.ObjectId.isValid(companyId))
                return [];
            filter.companyId = new mongoose_1.Types.ObjectId(companyId);
        }
        const vehicles = await this.vehiclesRepository.findAll(filter);
        const result = await Promise.all(vehicles.map(async (v) => {
            const hasActiveTrips = await this.tripsService.checkVehicleHasActiveTrips(v._id.toString());
            return {
                ...v.toObject(),
                hasActiveTrips,
            };
        }));
        return result;
    }
    async findOne(id) {
        const vehicle = await this.vehiclesRepository.findById(id);
        if (!vehicle)
            throw new common_1.NotFoundException('Phương tiện không tồn tại.');
        return vehicle;
    }
    async update(id, payload) {
        const existingVehicle = await this.findOne(id);
        if (payload.vehicleNumber &&
            payload.vehicleNumber.toUpperCase() !== existingVehicle.vehicleNumber) {
            const isDuplicated = await this.vehiclesRepository.checkDuplicateNumber(existingVehicle.companyId, payload.vehicleNumber, id);
            if (isDuplicated)
                throw new common_1.ConflictException(`Biển số ${payload.vehicleNumber} đã tồn tại trong hệ thống.`);
        }
        if (payload.status &&
            payload.status !== shared_types_1.VehicleStatus.ACTIVE &&
            payload.status !== existingVehicle.status) {
            const hasTrips = await this.tripsService.checkVehicleHasActiveTrips(id);
            if (hasTrips) {
                throw new common_1.ConflictException('Xe đang có chuyến đi đã lên lịch. Không thể đổi trạng thái lúc này.');
            }
        }
        const currentRows = existingVehicle.seatRows;
        const currentCols = existingVehicle.seatColumns;
        const currentFloors = existingVehicle.floors;
        const currentAisles = JSON.stringify([...existingVehicle.aislePositions].sort());
        const currentFullRows = JSON.stringify([...(existingVehicle.fullRows || [])].sort());
        const newRows = payload.seatRows ?? currentRows;
        const newCols = payload.seatColumns ?? currentCols;
        const newFloors = payload.floors ?? currentFloors;
        const newAislesRaw = payload.aislePositions !== undefined
            ? payload.aislePositions
            : existingVehicle.aislePositions;
        const newAislesStr = JSON.stringify([...newAislesRaw].sort());
        const newFullRowsRaw = payload.fullRows !== undefined
            ? payload.fullRows
            : existingVehicle.fullRows || [];
        const newFullRowsStr = JSON.stringify([...newFullRowsRaw].sort());
        const isStructureChanged = newRows !== currentRows ||
            newCols !== currentCols ||
            newFloors !== currentFloors ||
            newAislesStr !== currentAisles ||
            newFullRowsStr !== currentFullRows;
        let calculatedData = {};
        if (isStructureChanged) {
            const hasTrips = await this.tripsService.checkVehicleHasActiveTrips(id);
            if (hasTrips) {
                throw new common_1.ConflictException(`Không thể sửa cấu trúc ghế khi xe đang có chuyến đi hoạt động.`);
            }
            const configResult = (0, business_logic_1.calculateVehicleConfig)(newRows, newCols, newAislesRaw, newFloors, newFullRowsRaw);
            calculatedData = {
                totalSeats: configResult.totalSeats,
                seatMap: configResult.seatMapFloor1,
                seatMapFloor2: configResult.seatMapFloor2,
            };
        }
        const updateData = {
            ...payload,
            vehicleNumber: payload.vehicleNumber?.toUpperCase(),
            ...calculatedData,
        };
        Object.keys(updateData).forEach((key) => updateData[key] === undefined &&
            delete updateData[key]);
        return this.vehiclesRepository.update(id, updateData);
    }
    async remove(id) {
        const hasTrips = await this.tripsService.checkVehicleHasActiveTrips(id);
        if (hasTrips) {
            throw new common_1.ConflictException(`Không thể xóa xe khi đang có chuyến đi hoạt động.`);
        }
        return this.vehiclesRepository.update(id, {
            status: shared_types_1.VehicleStatus.INACTIVE,
        });
    }
};
exports.VehiclesService = VehiclesService;
exports.VehiclesService = VehiclesService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)((0, common_1.forwardRef)(() => trips_service_1.TripsService))),
    __metadata("design:paramtypes", [typeof (_a = typeof vehicles_repository_1.VehiclesRepository !== "undefined" && vehicles_repository_1.VehiclesRepository) === "function" ? _a : Object, typeof (_b = typeof trips_service_1.TripsService !== "undefined" && trips_service_1.TripsService) === "function" ? _b : Object])
], VehiclesService);


/***/ }),
/* 90 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var _a, _b, _c, _d, _e, _f, _g;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.TripsService = void 0;
const common_1 = __webpack_require__(1);
const event_emitter_1 = __webpack_require__(5);
const business_logic_1 = __webpack_require__(16);
const shared_types_1 = __webpack_require__(32);
const dayjs_1 = __importDefault(__webpack_require__(23));
const timezone_1 = __importDefault(__webpack_require__(91));
const utc_1 = __importDefault(__webpack_require__(92));
const mongoose_1 = __webpack_require__(62);
const bookings_repository_1 = __webpack_require__(78);
const companies_service_1 = __webpack_require__(76);
const locations_repository_1 = __webpack_require__(69);
const maps_service_1 = __webpack_require__(93);
const vehicles_service_1 = __webpack_require__(89);
const trips_repository_1 = __webpack_require__(96);
dayjs_1.default.extend(utc_1.default);
dayjs_1.default.extend(timezone_1.default);
const TZ = 'Asia/Ho_Chi_Minh';
let TripsService = class TripsService {
    constructor(tripsRepository, vehiclesService, companiesService, mapsService, locationsRepository, bookingsRepository, eventEmitter) {
        this.tripsRepository = tripsRepository;
        this.vehiclesService = vehiclesService;
        this.companiesService = companiesService;
        this.mapsService = mapsService;
        this.locationsRepository = locationsRepository;
        this.bookingsRepository = bookingsRepository;
        this.eventEmitter = eventEmitter;
    }
    async searchTripsByLocationId(fromLocationId, toLocationId, date, options) {
        return this.tripsRepository.searchTripsByLocationId(fromLocationId, toLocationId, date, { includeDeparted: options?.includeDeparted ?? true });
    }
    async findActiveTrips(date) {
        const targetDate = date || (0, dayjs_1.default)().tz(TZ).format('YYYY-MM-DD');
        const startOfDay = dayjs_1.default.tz(targetDate, TZ).startOf('day').toDate();
        const endOfDay = dayjs_1.default
            .tz(targetDate, TZ)
            .add(1, 'day')
            .startOf('day')
            .toDate();
        const filter = {
            departureTime: { $gte: startOfDay, $lt: endOfDay },
            status: { $in: [shared_types_1.TripStatus.SCHEDULED, shared_types_1.TripStatus.DEPARTED] },
            isRecurrenceTemplate: false,
        };
        return this.tripsRepository.findManagementTrips(filter);
    }
    async findTripsForDriver(driverUserId, date) {
        if (!driverUserId || !mongoose_1.Types.ObjectId.isValid(String(driverUserId))) {
            return [];
        }
        const targetDate = date || (0, dayjs_1.default)().tz(TZ).format('YYYY-MM-DD');
        const startOfDay = dayjs_1.default.tz(targetDate, TZ).startOf('day').toDate();
        const endOfDay = dayjs_1.default
            .tz(targetDate, TZ)
            .add(1, 'day')
            .startOf('day')
            .toDate();
        const filter = {
            driverId: new mongoose_1.Types.ObjectId(driverUserId),
            departureTime: { $gte: startOfDay, $lt: endOfDay },
            status: { $in: [shared_types_1.TripStatus.SCHEDULED, shared_types_1.TripStatus.DEPARTED] },
            isRecurrenceTemplate: false,
        };
        return this.tripsRepository.findManagementTrips(filter);
    }
    async create(payload) {
        const { companyId, vehicleId, route, departureTime, expectedArrivalTime } = payload;
        const depart = new Date(departureTime);
        const arrive = new Date(expectedArrivalTime);
        const [company, vehicle] = await Promise.all([
            this.companiesService.findOne(companyId),
            this.vehiclesService.findOne(vehicleId),
        ]);
        if (company.status !== 'active') {
            throw new common_1.BadRequestException('Nhà xe đang ngừng hoạt động.');
        }
        if (vehicle.status !== shared_types_1.VehicleStatus.ACTIVE) {
            throw new common_1.BadRequestException(`Xe ${vehicle.vehicleNumber} không khả dụng.`);
        }
        const rawVehicleCoId = vehicle.companyId?._id || vehicle.companyId;
        const vehicleCoIdStr = String(rawVehicleCoId).trim();
        const payloadCoIdStr = String(companyId).trim();
        if (vehicleCoIdStr !== payloadCoIdStr) {
            throw new common_1.BadRequestException(`Xe không thuộc về nhà xe này. (Xe: ${vehicleCoIdStr} vs Yêu cầu: ${payloadCoIdStr})`);
        }
        const mapInfo = { polyline: '', duration: 0, distance: 0 };
        const vehicleParam = {
            ...vehicle.toObject(),
            _id: vehicle._id.toString(),
        };
        const initialSeats = (0, business_logic_1.initializeTripSeats)(vehicleParam);
        const readySeats = initialSeats.map((s) => ({
            ...s,
            status: shared_types_1.SeatStatus.AVAILABLE,
            bookingId: undefined,
        }));
        const stopsData = (route.stops || []).map((stop) => ({
            locationId: stop.locationId,
            expectedArrivalTime: new Date(stop.expectedArrivalTime),
            expectedDepartureTime: stop.expectedDepartureTime
                ? new Date(stop.expectedDepartureTime)
                : undefined,
            status: shared_types_1.TripStopStatus.PENDING,
        }));
        const tripData = {
            companyId: new mongoose_1.Types.ObjectId(companyId),
            vehicleId: new mongoose_1.Types.ObjectId(vehicleId),
            route: {
                fromLocationId: new mongoose_1.Types.ObjectId(route.fromLocationId),
                toLocationId: new mongoose_1.Types.ObjectId(route.toLocationId),
                stops: stopsData.map((stop) => ({
                    ...stop,
                    locationId: new mongoose_1.Types.ObjectId(stop.locationId),
                })),
                ...mapInfo,
            },
            departureTime: depart,
            expectedArrivalTime: arrive,
            price: payload.price,
            status: shared_types_1.TripStatus.SCHEDULED,
            availableSeatsCount: readySeats.length,
            isRecurrenceTemplate: payload.isRecurrenceTemplate || false,
            isRecurrenceActive: payload.isRecurrenceTemplate || false,
            seats: readySeats,
        };
        const createdTrip = await this.tripsRepository.create(tripData);
        return createdTrip;
    }
    async findPublicTrips(query) {
        const startOfDay = dayjs_1.default
            .tz(query.date, 'Asia/Ho_Chi_Minh')
            .startOf('day')
            .toDate();
        const endOfDay = dayjs_1.default
            .tz(query.date, 'Asia/Ho_Chi_Minh')
            .add(1, 'day')
            .startOf('day')
            .toDate();
        if (query.fromLocationId && query.toLocationId) {
            const trips = await this.tripsRepository.searchTripsByLocationId(query.fromLocationId, query.toLocationId, query.date);
            return trips.map((trip) => {
                const availableCount = trip.seats
                    ? trip.seats.filter((s) => s.status === shared_types_1.SeatStatus.AVAILABLE)
                        .length
                    : (trip.availableSeatsCount ?? 0);
                return {
                    ...trip,
                    seats: undefined,
                    availableSeatsCount: availableCount,
                };
            });
        }
        if (query.from && query.to) {
            const rawTrips = await this.tripsRepository.findPublicTripsByCondition(startOfDay, endOfDay, query.from, query.to);
            return rawTrips.map((trip) => {
                const availableCount = trip.seats
                    ? trip.seats.filter((s) => s.status === shared_types_1.SeatStatus.AVAILABLE)
                        .length
                    : 0;
                return {
                    ...trip,
                    seats: undefined,
                    availableSeatsCount: availableCount,
                };
            });
        }
        throw new common_1.BadRequestException('Missing required search parameters');
    }
    async findOne(id) {
        try {
            if (!id || !mongoose_1.Types.ObjectId.isValid(id)) {
                throw new common_1.BadRequestException('ID chuyến đi không hợp lệ.');
            }
            const trip = await this.tripsRepository.findByIdWithDetails(id);
            if (!trip) {
                throw new common_1.NotFoundException('Chuyến đi không tồn tại.');
            }
            return trip;
        }
        catch (error) {
            if (error instanceof common_1.BadRequestException)
                throw error;
            if (error instanceof common_1.NotFoundException)
                throw error;
            throw new common_1.InternalServerErrorException('Không thể lấy thông tin chuyến đi.');
        }
    }
    async update(id, payload) {
        const existingTrip = await this.findOne(id);
        const hasActiveBookings = existingTrip.seats.some((s) => s.status === shared_types_1.SeatStatus.BOOKED || s.status === shared_types_1.SeatStatus.HELD);
        if (hasActiveBookings) {
            if (payload.price !== undefined && payload.price !== existingTrip.price) {
                throw new common_1.ConflictException('Không thể đổi giá vé khi đã có người đặt.');
            }
            if (payload.departureTime) {
                const oldTime = new Date(existingTrip.departureTime).getTime();
                const newTime = new Date(payload.departureTime).getTime();
                if (oldTime !== newTime) {
                    throw new common_1.ConflictException('Không thể đổi giờ khởi hành khi đã có vé được đặt.');
                }
            }
        }
        const updateData = {};
        if (payload.status)
            updateData.status = payload.status;
        if (payload.price !== undefined)
            updateData.price = payload.price;
        if (payload.departureTime)
            updateData.departureTime = new Date(payload.departureTime);
        if (payload.expectedArrivalTime)
            updateData.expectedArrivalTime = new Date(payload.expectedArrivalTime);
        if (payload.isRecurrenceActive !== undefined)
            updateData.isRecurrenceActive = payload.isRecurrenceActive;
        if (payload.isRecurrenceTemplate !== undefined)
            updateData.isRecurrenceTemplate = payload.isRecurrenceTemplate;
        return this.tripsRepository.update(id, updateData);
    }
    async cancel(id) {
        const trip = await this.tripsRepository.findById(id);
        if (!trip)
            throw new common_1.NotFoundException('Trip not found');
        if (trip.status === shared_types_1.TripStatus.ARRIVED)
            throw new common_1.BadRequestException('Cannot cancel arrived trip');
        trip.status = shared_types_1.TripStatus.CANCELLED;
        trip.seats.forEach((s) => {
            s.status = shared_types_1.SeatStatus.AVAILABLE;
            s.bookingId = undefined;
        });
        await this.tripsRepository.save(trip);
        this.eventEmitter.emit('trip.cancelled', { tripId: id });
        return trip;
    }
    async updateSeatStatus(tripId, payload) {
        const trip = await this.tripsRepository.findById(tripId);
        if (!trip)
            throw new common_1.NotFoundException();
        payload.seatNumbers.forEach((num) => {
            const seat = trip.seats.find((s) => s.seatNumber === num);
            if (seat) {
                seat.status = payload.status;
                seat.bookingId = payload.bookingId
                    ? new mongoose_1.Types.ObjectId(payload.bookingId)
                    : undefined;
            }
        });
        trip.availableSeatsCount = trip.seats.filter((s) => s.status === shared_types_1.SeatStatus.AVAILABLE).length;
        await this.tripsRepository.save(trip);
    }
    async findAllForManagement(companyId) {
        const filter = {};
        if (companyId) {
            filter.companyId = new mongoose_1.Types.ObjectId(companyId);
        }
        const trips = await this.tripsRepository.findManagementTrips(filter);
        return trips;
    }
    async search(fromId, toId, date) {
        if (!fromId || !toId || !date) {
            throw new common_1.BadRequestException('Missing search params');
        }
        return this.tripsRepository.search({
            from: fromId,
            to: toId,
            date,
            isActive: true,
        });
    }
    async searchByFrom(fromId) {
        if (!fromId) {
            throw new common_1.BadRequestException('Missing fromId');
        }
        return this.tripsRepository.searchByFrom(fromId);
    }
    async searchByRoute(fromId, toId) {
        if (!fromId || !toId) {
            throw new common_1.BadRequestException('Missing route params');
        }
        return this.tripsRepository.searchByRoute(fromId, toId);
    }
    async toggleRecurrence(id, isActive) {
        const trip = await this.tripsRepository.findById(id);
        if (!trip || !trip.isRecurrenceTemplate) {
            throw new common_1.BadRequestException('Không phải chuyến đi mẫu.');
        }
        trip.isRecurrenceActive = isActive;
        return this.tripsRepository.save(trip);
    }
    async checkVehicleHasActiveTrips(vehicleId) {
        return this.tripsRepository.hasActiveTripsForVehicle(vehicleId);
    }
    async findPopularRoutes(limit = 5) {
        return this.bookingsRepository.getPopularRoutes(limit);
    }
    async updateTripStopStatus(tripId, stopLocationId, status) {
        const result = await this.tripsRepository.updateStopStatus(tripId, stopLocationId, status);
        if (!result) {
            throw new common_1.NotFoundException('Không tìm thấy chuyến hoặc trạm.');
        }
        return result;
    }
    async assignDriver(tripId, driverId) {
        const trip = await this.findOne(tripId);
        return this.tripsRepository.update(tripId, {
            $set: { driverId: new mongoose_1.Types.ObjectId(driverId) },
        });
    }
    toGeoPointFromLocationDoc(loc) {
        const coords = loc?.location?.coordinates;
        if (!Array.isArray(coords) || coords.length < 2)
            return null;
        const lng = Number(coords[0]);
        const lat = Number(coords[1]);
        if (!Number.isFinite(lat) || !Number.isFinite(lng))
            return null;
        return { lat, lng };
    }
    async getRouteForTrip(tripId) {
        if (!tripId || !mongoose_1.Types.ObjectId.isValid(tripId)) {
            throw new common_1.BadRequestException('TripId không hợp lệ.');
        }
        const trip = await this.tripsRepository.findByIdWithDetails(tripId);
        if (!trip)
            throw new common_1.NotFoundException('Chuyến đi không tồn tại.');
        if (trip?.route?.polyline) {
            return {
                polyline: trip.route.polyline,
                distance: Number(trip.route.distance || 0),
                duration: Number(trip.route.duration || 0),
            };
        }
        const from = this.toGeoPointFromLocationDoc(trip?.route?.fromLocationId);
        const to = this.toGeoPointFromLocationDoc(trip?.route?.toLocationId);
        const stops = Array.isArray(trip?.route?.stops)
            ? trip.route.stops
            : [];
        const stopPoints = stops
            .map((s) => this.toGeoPointFromLocationDoc(s?.locationId))
            .filter(Boolean);
        if (!from || !to) {
            throw new common_1.BadRequestException('Thiếu tọa độ điểm đi/đến để tính lộ trình.');
        }
        const waypoints = [from, ...stopPoints, to];
        const routeInfo = await this.mapsService.getRouteInfo(waypoints);
        await this.tripsRepository.update(tripId, {
            $set: {
                'route.polyline': routeInfo.polyline,
                'route.distance': routeInfo.distance,
                'route.duration': routeInfo.duration,
            },
        });
        return routeInfo;
    }
    async updateLiveLocation(tripId, payload, user) {
        if (!tripId || !mongoose_1.Types.ObjectId.isValid(tripId)) {
            throw new common_1.BadRequestException('TripId không hợp lệ.');
        }
        const lat = Number(payload?.lat);
        const lng = Number(payload?.lng);
        const heading = payload?.heading === undefined ? undefined : Number(payload.heading);
        const speed = payload?.speed === undefined ? undefined : Number(payload.speed);
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
            throw new common_1.BadRequestException('lat/lng không hợp lệ.');
        }
        const trip = await this.tripsRepository.findById(tripId);
        if (!trip)
            throw new common_1.NotFoundException('Chuyến đi không tồn tại.');
        if (user?.roles?.includes('driver') && trip.driverId) {
            const assigned = String(trip.driverId);
            const me = String(user?.id || user?._id || '');
            if (me && assigned && assigned !== me) {
            }
        }
        const updatedAt = new Date();
        const updated = await this.tripsRepository.update(tripId, {
            $set: {
                currentLocation: { type: 'Point', coordinates: [lng, lat] },
                currentHeading: Number.isFinite(heading) ? heading : undefined,
                currentSpeed: Number.isFinite(speed) ? speed : undefined,
                currentLocationUpdatedAt: updatedAt,
            },
        });
        return {
            tripId,
            lat,
            lng,
            heading: Number.isFinite(heading) ? heading : null,
            speed: Number.isFinite(speed) ? speed : null,
            updatedAt,
            saved: !!updated,
        };
    }
    async getLiveLocation(tripId) {
        if (!tripId || !mongoose_1.Types.ObjectId.isValid(tripId)) {
            throw new common_1.BadRequestException('TripId không hợp lệ.');
        }
        const trip = await this.tripsRepository.findById(tripId);
        if (!trip)
            throw new common_1.NotFoundException('Chuyến đi không tồn tại.');
        const coords = trip?.currentLocation?.coordinates;
        if (!Array.isArray(coords) || coords.length < 2) {
            return {
                lat: null,
                lng: null,
                heading: null,
                speed: null,
                updatedAt: trip?.currentLocationUpdatedAt ?? null,
            };
        }
        return {
            lat: Number(coords[1]),
            lng: Number(coords[0]),
            heading: trip?.currentHeading ?? null,
            speed: trip?.currentSpeed ?? null,
            updatedAt: trip?.currentLocationUpdatedAt ?? null,
        };
    }
};
exports.TripsService = TripsService;
exports.TripsService = TripsService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)((0, common_1.forwardRef)(() => vehicles_service_1.VehiclesService))),
    __param(5, (0, common_1.Inject)((0, common_1.forwardRef)(() => bookings_repository_1.BookingsRepository))),
    __metadata("design:paramtypes", [typeof (_a = typeof trips_repository_1.TripsRepository !== "undefined" && trips_repository_1.TripsRepository) === "function" ? _a : Object, typeof (_b = typeof vehicles_service_1.VehiclesService !== "undefined" && vehicles_service_1.VehiclesService) === "function" ? _b : Object, typeof (_c = typeof companies_service_1.CompaniesService !== "undefined" && companies_service_1.CompaniesService) === "function" ? _c : Object, typeof (_d = typeof maps_service_1.MapsService !== "undefined" && maps_service_1.MapsService) === "function" ? _d : Object, typeof (_e = typeof locations_repository_1.LocationsRepository !== "undefined" && locations_repository_1.LocationsRepository) === "function" ? _e : Object, typeof (_f = typeof bookings_repository_1.BookingsRepository !== "undefined" && bookings_repository_1.BookingsRepository) === "function" ? _f : Object, typeof (_g = typeof event_emitter_1.EventEmitter2 !== "undefined" && event_emitter_1.EventEmitter2) === "function" ? _g : Object])
], TripsService);


/***/ }),
/* 91 */
/***/ ((module) => {

"use strict";
module.exports = require("dayjs/plugin/timezone");

/***/ }),
/* 92 */
/***/ ((module) => {

"use strict";
module.exports = require("dayjs/plugin/utc");

/***/ }),
/* 93 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var MapsService_1;
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.MapsService = void 0;
const axios_1 = __webpack_require__(94);
const common_1 = __webpack_require__(1);
const config_1 = __webpack_require__(2);
const rxjs_1 = __webpack_require__(95);
let MapsService = MapsService_1 = class MapsService {
    constructor(httpService, configService) {
        this.httpService = httpService;
        this.configService = configService;
        this.logger = new common_1.Logger(MapsService_1.name);
        this.OSRM_BASE_URL = 'http://router.project-osrm.org';
        this.FALLBACK_SPEED_KMH = 50;
        this.ROAD_CURVATURE_FACTOR = 1.3;
        const configUrl = this.configService.get('OSRM_API_URL');
        if (configUrl) {
            this.OSRM_BASE_URL = configUrl;
        }
    }
    async getRouteInfo(waypoints) {
        if (!waypoints || waypoints.length < 2) {
            throw new common_1.BadRequestException('Cần ít nhất 2 tọa độ để tạo tuyến đường.');
        }
        try {
            const coordsString = waypoints.map((c) => `${c.lng},${c.lat}`).join(';');
            const url = `${this.OSRM_BASE_URL}/route/v1/driving/${coordsString}?overview=full&geometries=polyline&annotations=duration,distance`;
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(url));
            const data = response.data;
            if (data.code === 'Ok' && data.routes && data.routes.length > 0) {
                const route = data.routes[0];
                const durationMultiplier = this.configService.get('ROUTE_DURATION_MULTIPLIER', 1.0);
                const legDurations = route.legs && Array.isArray(route.legs)
                    ? route.legs.map((leg) => Math.round(leg.duration * durationMultiplier))
                    : [];
                return {
                    polyline: route.geometry,
                    distance: route.distance,
                    duration: Math.round(route.duration * durationMultiplier),
                    legDurations,
                };
            }
            throw new Error(`OSRM Error: ${data.code}`);
        }
        catch (error) {
            this.logger.warn(`Map Service Fallback triggered. Reason: ${error instanceof Error ? error.message : String(error)}`);
            return this.calculateFallbackRoute(waypoints);
        }
    }
    calculateFallbackRoute(waypoints) {
        let totalDistanceMeters = 0;
        const legDurations = [];
        for (let i = 0; i < waypoints.length - 1; i++) {
            const p1 = waypoints[i];
            const p2 = waypoints[i + 1];
            const distMeters = this.getHaversineDistance(p1, p2);
            const estimatedRoadDistance = distMeters * this.ROAD_CURVATURE_FACTOR;
            const speedMps = (this.FALLBACK_SPEED_KMH * 1000) / 3600;
            const durationSeconds = Math.round(estimatedRoadDistance / speedMps);
            totalDistanceMeters += estimatedRoadDistance;
            legDurations.push(durationSeconds);
        }
        return {
            polyline: '',
            distance: Math.round(totalDistanceMeters),
            duration: legDurations.reduce((a, b) => a + b, 0),
            legDurations,
        };
    }
    getHaversineDistance(p1, p2) {
        const R = 6371e3;
        const phi1 = (p1.lat * Math.PI) / 180;
        const phi2 = (p2.lat * Math.PI) / 180;
        const deltaPhi = ((p2.lat - p1.lat) * Math.PI) / 180;
        const deltaLambda = ((p2.lng - p1.lng) * Math.PI) / 180;
        const a = Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
            Math.cos(phi1) *
                Math.cos(phi2) *
                Math.sin(deltaLambda / 2) *
                Math.sin(deltaLambda / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }
};
exports.MapsService = MapsService;
exports.MapsService = MapsService = MapsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof axios_1.HttpService !== "undefined" && axios_1.HttpService) === "function" ? _a : Object, typeof (_b = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _b : Object])
], MapsService);


/***/ }),
/* 94 */
/***/ ((module) => {

"use strict";
module.exports = require("@nestjs/axios");

/***/ }),
/* 95 */
/***/ ((module) => {

"use strict";
module.exports = require("rxjs");

/***/ }),
/* 96 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.TripsRepository = void 0;
const common_1 = __webpack_require__(1);
const mongoose_1 = __webpack_require__(6);
const shared_types_1 = __webpack_require__(32);
const mongoose_2 = __webpack_require__(62);
const trip_schema_1 = __webpack_require__(81);
const dayjs_1 = __importDefault(__webpack_require__(23));
const timezone_1 = __importDefault(__webpack_require__(91));
const utc_1 = __importDefault(__webpack_require__(92));
dayjs_1.default.extend(utc_1.default);
dayjs_1.default.extend(timezone_1.default);
const TZ = 'Asia/Ho_Chi_Minh';
const isValidObjectId = (id) => mongoose_2.Types.ObjectId.isValid(String(id || ''));
const toObjectId = (id) => new mongoose_2.Types.ObjectId(String(id));
let TripsRepository = class TripsRepository {
    constructor(tripModel) {
        this.tripModel = tripModel;
    }
    ensureObjectId(id, fieldName) {
        if (!isValidObjectId(id)) {
            throw new common_1.BadRequestException(`${fieldName} must be a valid Mongo ObjectId (24-hex). Received: ${id}`);
        }
        return toObjectId(id);
    }
    ensureDateYYYYMMDD(date) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(String(date || ''))) {
            throw new common_1.BadRequestException(`date must be YYYY-MM-DD. Received: ${date}`);
        }
        return String(date);
    }
    async create(doc, session) {
        const tripData = { ...doc };
        if (tripData.companyId && typeof tripData.companyId === 'string') {
            if (!isValidObjectId(tripData.companyId)) {
                throw new common_1.BadRequestException(`Invalid companyId: ${tripData.companyId}`);
            }
            tripData.companyId = toObjectId(tripData.companyId);
        }
        if (tripData.vehicleId && typeof tripData.vehicleId === 'string') {
            if (!isValidObjectId(tripData.vehicleId)) {
                throw new common_1.BadRequestException(`Invalid vehicleId: ${tripData.vehicleId}`);
            }
            tripData.vehicleId = toObjectId(tripData.vehicleId);
        }
        if (tripData.route) {
            if (tripData.route.fromLocationId &&
                typeof tripData.route.fromLocationId === 'string') {
                if (!isValidObjectId(tripData.route.fromLocationId)) {
                    throw new common_1.BadRequestException(`Invalid route.fromLocationId: ${tripData.route.fromLocationId}`);
                }
                tripData.route.fromLocationId = toObjectId(tripData.route.fromLocationId);
            }
            if (tripData.route.toLocationId &&
                typeof tripData.route.toLocationId === 'string') {
                if (!isValidObjectId(tripData.route.toLocationId)) {
                    throw new common_1.BadRequestException(`Invalid route.toLocationId: ${tripData.route.toLocationId}`);
                }
                tripData.route.toLocationId = toObjectId(tripData.route.toLocationId);
            }
            if (Array.isArray(tripData.route.stops)) {
                tripData.route.stops = tripData.route.stops.map((stop) => {
                    const stopData = { ...stop };
                    if (stopData.locationId && typeof stopData.locationId === 'string') {
                        if (!isValidObjectId(stopData.locationId)) {
                            throw new common_1.BadRequestException(`Invalid stop.locationId: ${stopData.locationId}`);
                        }
                        stopData.locationId = toObjectId(stopData.locationId);
                    }
                    return stopData;
                });
            }
        }
        if (Array.isArray(tripData.seats)) {
            tripData.seats = tripData.seats.map((seat) => {
                const seatData = { ...seat };
                if (seatData.bookingId && typeof seatData.bookingId === 'string') {
                    if (!isValidObjectId(seatData.bookingId)) {
                        throw new common_1.BadRequestException(`Invalid seat.bookingId: ${seatData.bookingId}`);
                    }
                    seatData.bookingId = toObjectId(seatData.bookingId);
                }
                return seatData;
            });
        }
        if (tripData.recurrenceParentId &&
            typeof tripData.recurrenceParentId === 'string') {
            if (!isValidObjectId(tripData.recurrenceParentId)) {
                throw new common_1.BadRequestException(`Invalid recurrenceParentId: ${tripData.recurrenceParentId}`);
            }
            tripData.recurrenceParentId = toObjectId(tripData.recurrenceParentId);
        }
        const newTrip = new this.tripModel(tripData);
        return newTrip.save({ session });
    }
    async findById(id, session) {
        const objectId = typeof id === 'string' ? this.ensureObjectId(id, 'id') : id;
        return this.tripModel
            .findById(objectId)
            .session(session || null)
            .exec();
    }
    async findOne(filter) {
        return this.tripModel.findOne(filter).exec();
    }
    async save(trip, session) {
        return trip.save({ session });
    }
    async delete(id) {
        const objectId = this.ensureObjectId(id, 'id');
        return this.tripModel.findByIdAndDelete(objectId).exec();
    }
    async findByIdWithDetails(id) {
        const objectId = typeof id === 'string' ? this.ensureObjectId(id, 'id') : id;
        return this.tripModel
            .findById(objectId)
            .populate({
            path: 'companyId',
            model: 'Company',
            select: '_id name email phone logoUrl status',
        })
            .populate({
            path: 'vehicleId',
            model: 'Vehicle',
            select: '_id vehicleNumber type totalSeats status floors seatRows seatColumns aislePositions amenities',
        })
            .populate({
            path: 'route.fromLocationId',
            model: 'Location',
            select: '_id name province district address location',
        })
            .populate({
            path: 'route.toLocationId',
            model: 'Location',
            select: '_id name province district address location',
        })
            .populate({
            path: 'route.stops.locationId',
            model: 'Location',
            select: '_id name province district address location',
        })
            .lean()
            .exec();
    }
    async findManagementTrips(filter) {
        return this.tripModel
            .find(filter)
            .populate({
            path: 'companyId',
            model: 'Company',
            select: '_id name email phone logoUrl',
        })
            .populate({
            path: 'vehicleId',
            model: 'Vehicle',
            select: '_id vehicleNumber type totalSeats',
        })
            .populate({
            path: 'route.fromLocationId',
            model: 'Location',
            select: '_id name province',
        })
            .populate({
            path: 'route.toLocationId',
            model: 'Location',
            select: '_id name province',
        })
            .populate({
            path: 'driverId',
            model: 'UserDefinition',
            select: '_id name phone',
        })
            .sort({ departureTime: -1 })
            .lean()
            .exec();
    }
    async findActiveRecurrenceTemplates() {
        return this.tripModel
            .find({ isRecurrenceTemplate: true, isRecurrenceActive: true })
            .populate({ path: 'companyId', model: 'Company' })
            .populate({ path: 'vehicleId', model: 'Vehicle' })
            .lean()
            .exec();
    }
    async findPublicTripsByCondition(startOfDay, endOfDay, fromKeyword, toKeyword) {
        const fromRegex = new RegExp(fromKeyword, 'i');
        const toRegex = new RegExp(toKeyword, 'i');
        return this.tripModel
            .aggregate([
            {
                $match: {
                    departureTime: { $gte: startOfDay, $lt: endOfDay },
                    status: { $in: [shared_types_1.TripStatus.SCHEDULED, shared_types_1.TripStatus.DEPARTED] },
                    isRecurrenceTemplate: false,
                },
            },
            {
                $lookup: {
                    from: 'locations',
                    localField: 'route.fromLocationId',
                    foreignField: '_id',
                    as: 'fromLoc',
                },
            },
            {
                $lookup: {
                    from: 'locations',
                    localField: 'route.toLocationId',
                    foreignField: '_id',
                    as: 'toLoc',
                },
            },
            { $unwind: '$fromLoc' },
            { $unwind: '$toLoc' },
            {
                $match: {
                    'fromLoc.province': { $regex: fromRegex },
                    'toLoc.province': { $regex: toRegex },
                },
            },
            {
                $lookup: {
                    from: 'companies',
                    localField: 'companyId',
                    foreignField: '_id',
                    as: 'company',
                },
            },
            { $unwind: '$company' },
            { $match: { 'company.status': 'active' } },
            {
                $lookup: {
                    from: 'vehicles',
                    localField: 'vehicleId',
                    foreignField: '_id',
                    as: 'vehicle',
                },
            },
            { $unwind: '$vehicle' },
            {
                $project: {
                    _id: 1,
                    departureTime: 1,
                    expectedArrivalTime: 1,
                    price: 1,
                    seats: 1,
                    status: 1,
                    'company._id': 1,
                    'company.name': 1,
                    'company.logoUrl': 1,
                    'vehicle.type': 1,
                    fromLocation: '$fromLoc',
                    toLocation: '$toLoc',
                },
            },
        ])
            .exec();
    }
    async findDailyTrip(parentId, date) {
        const objectId = typeof parentId === 'string'
            ? this.ensureObjectId(parentId, 'parentId')
            : parentId;
        return this.tripModel
            .findOne({
            recurrenceParentId: objectId,
            departureTime: date,
        })
            .exec();
    }
    async update(id, updateData, session) {
        const objectId = typeof id === 'string' ? this.ensureObjectId(id, 'id') : id;
        return this.tripModel
            .findByIdAndUpdate(objectId, updateData, {
            returnDocument: 'after',
            session,
        })
            .lean()
            .exec();
    }
    async searchTripsByLocationId(fromLocationId, toLocationId, date, options) {
        const dateStr = this.ensureDateYYYYMMDD(date);
        const fromId = this.ensureObjectId(fromLocationId, 'fromLocationId');
        const toId = this.ensureObjectId(toLocationId, 'toLocationId');
        const start = dayjs_1.default.tz(dateStr, TZ).startOf('day').toDate();
        const end = dayjs_1.default.tz(dateStr, TZ).add(1, 'day').startOf('day').toDate();
        const includeDeparted = options?.includeDeparted ?? true;
        const statuses = includeDeparted
            ? [shared_types_1.TripStatus.SCHEDULED, shared_types_1.TripStatus.DEPARTED]
            : [shared_types_1.TripStatus.SCHEDULED];
        const filter = {
            'route.fromLocationId': fromId,
            'route.toLocationId': toId,
            departureTime: { $gte: start, $lt: end },
            status: { $in: statuses },
            isRecurrenceTemplate: false,
        };
        return this.tripModel
            .find(filter)
            .populate({
            path: 'companyId',
            model: 'Company',
            select: '_id name logoUrl status',
        })
            .populate({
            path: 'vehicleId',
            model: 'Vehicle',
            select: '_id vehicleNumber type totalSeats status amenities',
        })
            .populate({
            path: 'route.fromLocationId',
            model: 'Location',
            select: '_id name province district address location',
        })
            .populate({
            path: 'route.toLocationId',
            model: 'Location',
            select: '_id name province district address location',
        })
            .sort({ departureTime: 1 })
            .lean()
            .exec();
    }
    async search(filter) {
        return this.tripModel
            .find(filter)
            .populate({ path: 'route.fromLocationId', model: 'Location' })
            .populate({ path: 'route.toLocationId', model: 'Location' })
            .populate({ path: 'companyId', model: 'Company' })
            .sort({ departureTime: 1 })
            .lean()
            .exec();
    }
    async searchByRoute(fromId, toId) {
        const f = this.ensureObjectId(fromId, 'fromId');
        const t = this.ensureObjectId(toId, 'toId');
        return this.tripModel
            .find({
            'route.fromLocationId': f,
            'route.toLocationId': t,
            status: { $ne: shared_types_1.TripStatus.ARRIVED },
            isRecurrenceTemplate: false,
        })
            .populate({
            path: 'companyId',
            model: 'Company',
            select: '_id name logoUrl',
        })
            .populate({
            path: 'vehicleId',
            model: 'Vehicle',
            select: '_id vehicleNumber type totalSeats',
        })
            .populate({
            path: 'route.fromLocationId',
            model: 'Location',
            select: '_id name province',
        })
            .populate({
            path: 'route.toLocationId',
            model: 'Location',
            select: '_id name province',
        })
            .sort({ departureTime: 1 })
            .lean()
            .exec();
    }
    async searchByFrom(fromId) {
        const f = this.ensureObjectId(fromId, 'fromId');
        return this.tripModel
            .find({
            'route.fromLocationId': f,
            status: { $ne: shared_types_1.TripStatus.ARRIVED },
            isRecurrenceTemplate: false,
        })
            .populate({
            path: 'companyId',
            model: 'Company',
            select: '_id name logoUrl',
        })
            .populate({
            path: 'vehicleId',
            model: 'Vehicle',
            select: '_id vehicleNumber type totalSeats amenities',
        })
            .populate({
            path: 'route.fromLocationId',
            model: 'Location',
            select: '_id name province',
        })
            .populate({
            path: 'route.toLocationId',
            model: 'Location',
            select: '_id name province',
        })
            .sort({ departureTime: 1 })
            .lean()
            .exec();
    }
    async hasActiveTripsForVehicle(vehicleId) {
        const vId = this.ensureObjectId(vehicleId, 'vehicleId');
        const count = await this.tripModel
            .countDocuments({
            vehicleId: vId,
            status: { $in: [shared_types_1.TripStatus.SCHEDULED, shared_types_1.TripStatus.DEPARTED] },
        })
            .exec();
        return count > 0;
    }
    async updateStopStatus(tripId, locationId, status) {
        const tId = this.ensureObjectId(tripId, 'tripId');
        const lId = this.ensureObjectId(locationId, 'locationId');
        return this.tripModel
            .findOneAndUpdate({
            _id: tId,
            'route.stops.locationId': lId,
        }, {
            $set: { 'route.stops.$.status': status },
        }, { returnDocument: 'after' })
            .lean()
            .exec();
    }
    async updateManyStatus(filter, newStatus) {
        return this.tripModel
            .updateMany(filter, { $set: { status: newStatus } })
            .exec();
    }
};
exports.TripsRepository = TripsRepository;
exports.TripsRepository = TripsRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(trip_schema_1.TripDefinition.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object])
], TripsRepository);


/***/ }),
/* 97 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.VehiclesRepository = void 0;
const common_1 = __webpack_require__(1);
const mongoose_1 = __webpack_require__(6);
const mongoose_2 = __webpack_require__(62);
const vehicle_schema_1 = __webpack_require__(85);
let VehiclesRepository = class VehiclesRepository {
    constructor(vehicleModel) {
        this.vehicleModel = vehicleModel;
    }
    async create(doc, session) {
        try {
            const newVehicle = new this.vehicleModel(doc);
            return await newVehicle.save({ session });
        }
        catch (error) {
            if (error &&
                typeof error === 'object' &&
                'code' in error &&
                error.code === 11000) {
                throw new common_1.ConflictException('Biển số xe đã tồn tại trong hệ thống của nhà xe này.');
            }
            throw error;
        }
    }
    async findOne(filter) {
        return this.vehicleModel.findOne(filter).exec();
    }
    async findById(id) {
        if (!mongoose_2.Types.ObjectId.isValid(id.toString()))
            return null;
        return this.vehicleModel
            .findById(id)
            .populate('companyId', 'name code')
            .exec();
    }
    async findAll(filter = {}) {
        return this.vehicleModel
            .find(filter)
            .populate('companyId', 'name code')
            .sort({ updatedAt: -1 })
            .exec();
    }
    async checkDuplicateNumber(companyId, vehicleNumber, excludeId) {
        const exist = await this.vehicleModel
            .findOne({
            companyId,
            vehicleNumber: vehicleNumber.toUpperCase(),
            _id: { $ne: excludeId },
        })
            .exec();
        return !!exist;
    }
    async update(id, updateData, session) {
        try {
            return await this.vehicleModel
                .findByIdAndUpdate(id, updateData, { new: true, session })
                .populate('companyId', 'name code')
                .exec();
        }
        catch (error) {
            if (error &&
                typeof error === 'object' &&
                'code' in error &&
                error.code === 11000) {
                throw new common_1.ConflictException('Biển số xe đã tồn tại trong hệ thống của nhà xe này.');
            }
            throw error;
        }
    }
};
exports.VehiclesRepository = VehiclesRepository;
exports.VehiclesRepository = VehiclesRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(vehicle_schema_1.VehicleDefinition.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object])
], VehiclesRepository);


/***/ }),
/* 98 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var TripSchedulerService_1;
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.TripSchedulerService = void 0;
const common_1 = __webpack_require__(1);
const schedule_1 = __webpack_require__(7);
const business_logic_1 = __webpack_require__(16);
const shared_types_1 = __webpack_require__(32);
const mongoose_1 = __webpack_require__(62);
const vehicles_service_1 = __webpack_require__(89);
const trips_repository_1 = __webpack_require__(96);
let TripSchedulerService = TripSchedulerService_1 = class TripSchedulerService {
    constructor(tripsRepository, vehiclesService) {
        this.tripsRepository = tripsRepository;
        this.vehiclesService = vehiclesService;
        this.logger = new common_1.Logger(TripSchedulerService_1.name);
        this.disabled = String(process.env.DISABLE_TRIP_SCHEDULER || '').toLowerCase() === 'true';
    }
    shouldRun(jobName) {
        if (!this.disabled)
            return true;
        this.logger.warn(`[SKIP] ${jobName}: DISABLE_TRIP_SCHEDULER is enabled.`);
        return false;
    }
    async handleDailyTripGeneration() {
        if (!this.shouldRun('DailyTripGeneration'))
            return;
        this.logger.log('>>> [JOB] Bắt đầu sinh chuyến đi tự động cho ngày mai...');
        const templates = await this.tripsRepository.findActiveRecurrenceTemplates();
        let successCount = 0;
        let failCount = 0;
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        for (const template of templates) {
            try {
                const tDate = new Date(template.departureTime);
                const nextDeparture = new Date(tomorrow);
                nextDeparture.setHours(tDate.getHours(), tDate.getMinutes(), 0, 0);
                const exists = await this.tripsRepository.findDailyTrip(template._id.toString(), nextDeparture);
                if (exists)
                    continue;
                const safeVehicleId = template.vehicleId?._id?.toString() ||
                    template.vehicleId.toString();
                const safeCompanyId = template.companyId?._id?.toString() ||
                    template.companyId.toString();
                const vehicle = await this.vehiclesService.findOne(safeVehicleId);
                const vehicleParam = {
                    ...vehicle.toObject(),
                    _id: vehicle._id.toString(),
                };
                const rawSeats = (0, business_logic_1.initializeTripSeats)(vehicleParam);
                const seats = rawSeats.map((seat) => ({
                    ...seat,
                    bookingId: seat.bookingId
                        ? new mongoose_1.Types.ObjectId(seat.bookingId)
                        : undefined,
                }));
                const durationMs = new Date(template.expectedArrivalTime).getTime() - tDate.getTime();
                const nextArrival = new Date(nextDeparture.getTime() + durationMs);
                await this.tripsRepository.create({
                    companyId: safeCompanyId,
                    vehicleId: safeVehicleId,
                    route: template.route,
                    price: template.price,
                    departureTime: nextDeparture,
                    expectedArrivalTime: nextArrival,
                    isRecurrenceTemplate: false,
                    isRecurrenceActive: false,
                    recurrenceParentId: template._id,
                    status: shared_types_1.TripStatus.SCHEDULED,
                    seats,
                    availableSeatsCount: seats.length,
                });
                successCount++;
            }
            catch (error) {
                this.logger.error(`Lỗi khi tạo chuyến mẫu ${template._id}:`, error);
                failCount++;
            }
        }
        this.logger.log(`<<<[JOB] Hoàn tất. Đã tạo: ${successCount} | Lỗi: ${failCount}`);
    }
    async handleUpdateDepartedTrips() {
        if (!this.shouldRun('UpdateDepartedTrips'))
            return;
        const now = new Date();
        const result = await this.tripsRepository.updateManyStatus({
            status: shared_types_1.TripStatus.SCHEDULED,
            departureTime: { $lte: now },
            isRecurrenceTemplate: false,
        }, shared_types_1.TripStatus.DEPARTED);
        if (result.modifiedCount > 0) {
            this.logger.log(`[STATUS] Đã chuyển ${result.modifiedCount} chuyến sang ĐANG CHẠY.`);
        }
    }
    async handleUpdateArrivedTrips() {
        if (!this.shouldRun('UpdateArrivedTrips'))
            return;
        const now = new Date();
        const result = await this.tripsRepository.updateManyStatus({
            status: { $in: [shared_types_1.TripStatus.DEPARTED, shared_types_1.TripStatus.SCHEDULED] },
            expectedArrivalTime: { $lt: now },
            isRecurrenceTemplate: false,
        }, shared_types_1.TripStatus.ARRIVED);
        if (result.modifiedCount > 0) {
            this.logger.log(`[STATUS] Đã chuyển ${result.modifiedCount} chuyến sang HOÀN THÀNH.`);
        }
    }
};
exports.TripSchedulerService = TripSchedulerService;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_DAY_AT_1AM),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TripSchedulerService.prototype, "handleDailyTripGeneration", null);
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_10_MINUTES),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TripSchedulerService.prototype, "handleUpdateDepartedTrips", null);
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_30_MINUTES),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TripSchedulerService.prototype, "handleUpdateArrivedTrips", null);
exports.TripSchedulerService = TripSchedulerService = TripSchedulerService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof trips_repository_1.TripsRepository !== "undefined" && trips_repository_1.TripsRepository) === "function" ? _a : Object, typeof (_b = typeof vehicles_service_1.VehiclesService !== "undefined" && vehicles_service_1.VehiclesService) === "function" ? _b : Object])
], TripSchedulerService);


/***/ }),
/* 99 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.TripsController = void 0;
const common_1 = __webpack_require__(1);
const sharedTypes = __importStar(__webpack_require__(32));
const validation_1 = __webpack_require__(47);
const jwt_auth_guard_1 = __webpack_require__(63);
const roles_guard_1 = __webpack_require__(65);
const current_user_decorator_1 = __webpack_require__(88);
const roles_decorator_1 = __webpack_require__(66);
const zod_validation_pipe_1 = __webpack_require__(67);
const trips_service_1 = __webpack_require__(90);
let TripsController = class TripsController {
    constructor(tripsService) {
        this.tripsService = tripsService;
    }
    async findPublicTrips(query) {
        return this.tripsService.findPublicTrips(query);
    }
    async listActive(date) {
        const trips = await this.tripsService.findActiveTrips(date);
        return { success: true, data: trips, count: trips.length };
    }
    async myDriverTrips(user, date) {
        const driverUserId = user?.userId ?? user?.id;
        const trips = await this.tripsService.findTripsForDriver(driverUserId, date);
        return { success: true, data: trips, count: trips.length };
    }
    async findForManagement(user, filterCmpId) {
        try {
            let targetId = filterCmpId;
            if (user.roles.includes(sharedTypes.UserRole.COMPANY_ADMIN)) {
                if (!user.companyId) {
                    throw new common_1.ForbiddenException('Không tìm thấy companyId của bạn');
                }
                targetId = user.companyId;
            }
            console.log('Controller - Finding trips for companyId:', targetId);
            const trips = await this.tripsService.findAllForManagement(targetId);
            return {
                success: true,
                data: trips,
                count: trips.length,
            };
        }
        catch (error) {
            console.error('Error in findForManagement:', error);
            throw error;
        }
    }
    async searchTrips(fromLocationId, toLocationId, date, includeDeparted) {
        if (!fromLocationId || !toLocationId || !date) {
            throw new common_1.BadRequestException('Missing required search parameters');
        }
        const include = includeDeparted !== 'false';
        console.log('[/trips/search] query =', {
            fromLocationId,
            toLocationId,
            date,
            includeDeparted: include,
        });
        const trips = await this.tripsService.searchTripsByLocationId(fromLocationId, toLocationId, date, { includeDeparted: include });
        return { success: true, data: trips, count: trips.length };
    }
    searchByFrom(fromId) {
        return this.tripsService.searchByFrom(fromId);
    }
    async getTripRoute(id) {
        const data = await this.tripsService.getRouteForTrip(id);
        return { success: true, data };
    }
    async getTripLocation(id) {
        const data = await this.tripsService.getLiveLocation(id);
        return { success: true, data };
    }
    async updateTripLocation(user, id, payload) {
        const data = await this.tripsService.updateLiveLocation(id, payload, user);
        return { success: true, data };
    }
    async create(user, payload) {
        if (user.roles.includes(sharedTypes.UserRole.COMPANY_ADMIN)) {
            payload.companyId = user.companyId;
        }
        const trip = await this.tripsService.create(payload);
        return {
            success: true,
            data: trip,
            message: 'Tạo chuyến đi thành công',
        };
    }
    async cancel(user, id) {
        if (user.roles.includes(sharedTypes.UserRole.COMPANY_ADMIN)) {
            const trip = await this.tripsService.findOne(id);
            const tripCompanyId = trip.companyId?._id?.toString?.() ?? trip.companyId.toString();
            if (tripCompanyId !== user.companyId) {
                throw new common_1.ForbiddenException();
            }
        }
        return this.tripsService.cancel(id);
    }
    async findOne(id) {
        const trip = await this.tripsService.findOne(id);
        return {
            success: true,
            data: trip,
        };
    }
    async assignDriver(user, tripId, payload) {
        if (user.roles.includes(sharedTypes.UserRole.COMPANY_ADMIN)) {
            const trip = await this.tripsService.findOne(tripId);
            const tripCompanyId = trip.companyId?._id?.toString() || trip.companyId?.toString();
            if (tripCompanyId !== user.companyId) {
                throw new common_1.ForbiddenException('Bạn không có quyền phân công cho chuyến đi của nhà xe khác.');
            }
        }
        await this.tripsService.assignDriver(tripId, payload.driverId);
        return { success: true, message: 'Phân công tài xế thành công' };
    }
    async toggleRecurrence(user, id, isActive) {
        if (user.roles.includes(sharedTypes.UserRole.COMPANY_ADMIN)) {
            const trip = await this.tripsService.findOne(id);
            const tripCompanyId = trip.companyId?._id?.toString?.() ?? trip.companyId.toString();
            if (tripCompanyId !== user.companyId) {
                throw new common_1.ForbiddenException('Không có quyền thao tác trên chuyến đi này.');
            }
        }
        return this.tripsService.toggleRecurrence(id, isActive);
    }
    async update(user, id, payload) {
        const trip = await this.tripsService.findOne(id);
        if (user.roles.includes(sharedTypes.UserRole.COMPANY_ADMIN)) {
            const tripCompanyId = trip.companyId._id?.toString() || trip.companyId.toString();
            if (tripCompanyId !== user.companyId) {
                throw new common_1.ForbiddenException('Không có quyền sửa chuyến đi của công ty khác.');
            }
        }
        return this.tripsService.update(id, payload);
    }
};
exports.TripsController = TripsController;
__decorate([
    (0, common_1.Get)(),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.SearchTripQuerySchema)),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof sharedTypes !== "undefined" && sharedTypes.SearchTripQuery) === "function" ? _b : Object]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "findPublicTrips", null);
__decorate([
    (0, common_1.Get)('active'),
    __param(0, (0, common_1.Query)('date')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "listActive", null);
__decorate([
    (0, common_1.Get)('driver/me'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.DRIVER ?? 'driver', sharedTypes.UserRole.ADMIN, sharedTypes.UserRole.COMPANY_ADMIN),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Query)('date')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_c = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _c : Object, String]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "myDriverTrips", null);
__decorate([
    (0, common_1.Get)('management/all'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.ADMIN, sharedTypes.UserRole.COMPANY_ADMIN),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Query)('companyId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_d = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _d : Object, String]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "findForManagement", null);
__decorate([
    (0, common_1.Get)('search'),
    __param(0, (0, common_1.Query)('fromLocationId')),
    __param(1, (0, common_1.Query)('toLocationId')),
    __param(2, (0, common_1.Query)('date')),
    __param(3, (0, common_1.Query)('includeDeparted')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "searchTrips", null);
__decorate([
    (0, common_1.Get)('search/from'),
    __param(0, (0, common_1.Query)('fromId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TripsController.prototype, "searchByFrom", null);
__decorate([
    (0, common_1.Get)(':id/route'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "getTripRoute", null);
__decorate([
    (0, common_1.Get)(':id/location'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "getTripLocation", null);
__decorate([
    (0, common_1.Post)(':id/location'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.DRIVER, sharedTypes.UserRole.ADMIN, sharedTypes.UserRole.COMPANY_ADMIN),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_e = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _e : Object, String, Object]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "updateTripLocation", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.ADMIN, sharedTypes.UserRole.COMPANY_ADMIN),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.CreateTripSchema)),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_f = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _f : Object, typeof (_g = typeof sharedTypes !== "undefined" && sharedTypes.CreateTripPayload) === "function" ? _g : Object]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id/cancel'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.ADMIN, sharedTypes.UserRole.COMPANY_ADMIN),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_h = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _h : Object, String]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "cancel", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id/assign-driver'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.ADMIN, sharedTypes.UserRole.COMPANY_ADMIN),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.AssignDriverSchema)),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_j = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _j : Object, String, Object]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "assignDriver", null);
__decorate([
    (0, common_1.Patch)(':id/toggle-recurrence'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.ADMIN, sharedTypes.UserRole.COMPANY_ADMIN),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)('isActive')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_k = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _k : Object, String, Boolean]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "toggleRecurrence", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.ADMIN, sharedTypes.UserRole.COMPANY_ADMIN),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.UpdateTripSchema)),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_l = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _l : Object, String, typeof (_m = typeof sharedTypes !== "undefined" && sharedTypes.UpdateTripPayload) === "function" ? _m : Object]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "update", null);
exports.TripsController = TripsController = __decorate([
    (0, common_1.Controller)('trips'),
    __metadata("design:paramtypes", [typeof (_a = typeof trips_service_1.TripsService !== "undefined" && trips_service_1.TripsService) === "function" ? _a : Object])
], TripsController);


/***/ }),
/* 100 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.BookingsController = void 0;
const common_1 = __webpack_require__(1);
const sharedTypes = __importStar(__webpack_require__(32));
const validation_1 = __webpack_require__(47);
const bookings_service_1 = __webpack_require__(101);
const jwt_auth_guard_1 = __webpack_require__(63);
const optional_jwt_auth_guard_1 = __webpack_require__(102);
const roles_guard_1 = __webpack_require__(65);
const roles_decorator_1 = __webpack_require__(66);
const current_user_decorator_1 = __webpack_require__(88);
const zod_validation_pipe_1 = __webpack_require__(67);
let BookingsController = class BookingsController {
    constructor(bookingsService) {
        this.bookingsService = bookingsService;
    }
    async createHold(payload, user) {
        return this.bookingsService.createHold(payload, user);
    }
    async manualConfirm(id, payload) {
        return this.bookingsService.confirmBooking(id, payload);
    }
    async getCompanyBookings(user) {
        console.log('GET /bookings/company - User:', {
            id: user.id,
            companyId: user.companyId,
            email: user.email,
        });
        try {
            const bookings = await this.bookingsService.getBookingsByCompany(user);
            console.log('Returning bookings:', bookings?.length || 0);
            return bookings;
        }
        catch (error) {
            console.error('Controller error:', error);
            throw error;
        }
    }
    async getById(id, user) {
        return this.bookingsService.getBookingById(id, user);
    }
    async cancel(id, user) {
        return this.bookingsService.cancelBooking(id, user);
    }
    async lookup(payload) {
        return this.bookingsService.lookup(payload);
    }
    async updateCustomerInfo(id, payload, user) {
        return this.bookingsService.updateCustomerInfo(id, payload, user);
    }
};
exports.BookingsController = BookingsController;
__decorate([
    (0, common_1.Post)('hold'),
    (0, common_1.UseGuards)(optional_jwt_auth_guard_1.OptionalJwtAuthGuard),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.CreateBookingSchema)),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof sharedTypes !== "undefined" && sharedTypes.CreateBookingPayload) === "function" ? _b : Object, typeof (_c = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _c : Object]),
    __metadata("design:returntype", Promise)
], BookingsController.prototype, "createHold", null);
__decorate([
    (0, common_1.Post)('confirm/:id'),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.ConfirmBookingSchema)),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_d = typeof sharedTypes !== "undefined" && sharedTypes.ConfirmBookingPayload) === "function" ? _d : Object]),
    __metadata("design:returntype", Promise)
], BookingsController.prototype, "manualConfirm", null);
__decorate([
    (0, common_1.Get)('company'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_e = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _e : Object]),
    __metadata("design:returntype", Promise)
], BookingsController.prototype, "getCompanyBookings", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_f = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _f : Object]),
    __metadata("design:returntype", Promise)
], BookingsController.prototype, "getById", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_g = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _g : Object]),
    __metadata("design:returntype", Promise)
], BookingsController.prototype, "cancel", null);
__decorate([
    (0, common_1.Post)('lookup'),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.LookupBookingSchema)),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_h = typeof sharedTypes !== "undefined" && sharedTypes.LookupBookingPayload) === "function" ? _h : Object]),
    __metadata("design:returntype", Promise)
], BookingsController.prototype, "lookup", null);
__decorate([
    (0, common_1.Patch)(':id/customer-info'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.ADMIN, sharedTypes.UserRole.COMPANY_ADMIN),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.UpdateBookingCustomerSchema)),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_j = typeof sharedTypes !== "undefined" && sharedTypes.UpdateBookingCustomerPayload) === "function" ? _j : Object, typeof (_k = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _k : Object]),
    __metadata("design:returntype", Promise)
], BookingsController.prototype, "updateCustomerInfo", null);
exports.BookingsController = BookingsController = __decorate([
    (0, common_1.Controller)('bookings'),
    __metadata("design:paramtypes", [typeof (_a = typeof bookings_service_1.BookingsService !== "undefined" && bookings_service_1.BookingsService) === "function" ? _a : Object])
], BookingsController);


/***/ }),
/* 101 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var BookingsService_1;
var _a, _b, _c, _d, _e;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.BookingsService = void 0;
const common_1 = __webpack_require__(1);
const config_1 = __webpack_require__(2);
const event_emitter_1 = __webpack_require__(5);
const business_logic_1 = __webpack_require__(16);
const shared_types_1 = __webpack_require__(32);
const mongoose_1 = __webpack_require__(62);
const trips_service_1 = __webpack_require__(90);
const users_service_1 = __webpack_require__(77);
const bookings_repository_1 = __webpack_require__(78);
let BookingsService = BookingsService_1 = class BookingsService {
    constructor(bookingsRepository, tripsService, usersService, configService, eventEmitter) {
        this.bookingsRepository = bookingsRepository;
        this.tripsService = tripsService;
        this.usersService = usersService;
        this.configService = configService;
        this.eventEmitter = eventEmitter;
        this.logger = new common_1.Logger(BookingsService_1.name);
    }
    isObjectId(id) {
        return mongoose_1.Types.ObjectId.isValid(id);
    }
    extractId(raw) {
        if (!raw)
            return '';
        if (typeof raw === 'string')
            return raw.trim();
        if (raw instanceof mongoose_1.Types.ObjectId)
            return raw.toString();
        if (typeof raw === 'object') {
            const v = raw?._id ?? raw?.id;
            if (v instanceof mongoose_1.Types.ObjectId)
                return v.toString();
            if (typeof v === 'string')
                return v.trim();
        }
        return '';
    }
    toObjectId(raw, fieldName) {
        const id = this.extractId(raw);
        if (!this.isObjectId(id))
            throw new common_1.BadRequestException(`${fieldName} không hợp lệ.`);
        return new mongoose_1.Types.ObjectId(id);
    }
    async getBookingsByCompany(user) {
        if (!user.companyId) {
            throw new common_1.ForbiddenException('User không thuộc company nào.');
        }
        return this.bookingsRepository.findByCompanyId(user.companyId);
    }
    async createHold(payload, user) {
        let createdBooking = null;
        try {
            const { tripId, passengers } = payload;
            if (!this.isObjectId(tripId)) {
                throw new common_1.BadRequestException('tripId không hợp lệ.');
            }
            if (!Array.isArray(passengers) || passengers.length === 0) {
                throw new common_1.BadRequestException('Danh sách hành khách không hợp lệ.');
            }
            const trip = await this.tripsService.findOne(String(tripId));
            if (!trip)
                throw new common_1.NotFoundException('Chuyến đi không tồn tại.');
            if (trip.status !== shared_types_1.TripStatus.SCHEDULED) {
                throw new common_1.BadRequestException('Chuyến đi không khả dụng để đặt.');
            }
            const companyIdStr = this.extractId(trip.companyId);
            if (!this.isObjectId(companyIdStr)) {
                throw new common_1.InternalServerErrorException('companyId của trip không hợp lệ.');
            }
            const seatNumbers = passengers.map((p) => String(p?.seatNumber ?? '').trim());
            if (seatNumbers.some((s) => !s)) {
                throw new common_1.BadRequestException('seatNumber không hợp lệ.');
            }
            if (new Set(seatNumbers).size !== seatNumbers.length) {
                throw new common_1.BadRequestException('Trùng lặp số ghế trong yêu cầu đặt vé.');
            }
            const tripSeats = Array.isArray(trip.seats) ? trip.seats : [];
            const unavailableSeats = tripSeats.filter((s) => seatNumbers.includes(String(s?.seatNumber)) &&
                s?.status !== shared_types_1.SeatStatus.AVAILABLE);
            if (unavailableSeats.length > 0) {
                throw new common_1.ConflictException(`Ghế ${unavailableSeats.map((s) => s.seatNumber).join(', ')} không còn trống.`);
            }
            let linkUserId = user?.id;
            if (!linkUserId && payload.contactEmail) {
                const existUser = await this.usersService.findOneByEmail(payload.contactEmail);
                if (existUser)
                    linkUserId = this.extractId(existUser._id);
            }
            if (linkUserId && !this.isObjectId(linkUserId)) {
                throw new common_1.BadRequestException('userId không hợp lệ.');
            }
            const unitPrice = Number(trip.price ?? 0);
            const totalAmount = (0, business_logic_1.calculateTotalAmount)(passengers.length, unitPrice);
            const holdMinutes = this.configService.get('SEAT_HOLD_DURATION_MINUTES', business_logic_1.BUSINESS_CONSTANTS.BOOKING.SEAT_HOLD_DURATION_MINUTES);
            const heldUntil = (0, business_logic_1.calculateHoldExpiration)(holdMinutes);
            const snapshotPassengers = passengers.map((p) => ({
                ...p,
                seatNumber: String(p.seatNumber).trim(),
                price: unitPrice,
            }));
            createdBooking = await this.bookingsRepository.create({
                tripId: this.toObjectId(tripId, 'tripId'),
                companyId: this.toObjectId(companyIdStr, 'companyId'),
                userId: linkUserId ? this.toObjectId(linkUserId, 'userId') : undefined,
                contactName: String(payload.contactName ?? '').trim(),
                contactPhone: String(payload.contactPhone ?? '').trim(),
                contactEmail: payload.contactEmail?.trim() || undefined,
                passengers: snapshotPassengers,
                totalAmount,
                status: shared_types_1.BookingStatus.HELD,
                heldUntil,
                paymentStatus: shared_types_1.PaymentStatus.PENDING,
            });
            const bookingId = this.extractId(createdBooking?._id);
            if (!this.isObjectId(bookingId)) {
                throw new common_1.InternalServerErrorException('Không lấy được bookingId hợp lệ từ booking vừa tạo.');
            }
            await this.tripsService.updateSeatStatus(String(tripId), {
                seatNumbers,
                status: shared_types_1.SeatStatus.HELD,
                bookingId,
            });
            return createdBooking;
        }
        catch (error) {
            try {
                if (createdBooking?._id) {
                    await this.bookingsRepository.deleteById(createdBooking._id.toString());
                }
            }
            catch (rollbackErr) {
                this.logger.error('Rollback booking failed', rollbackErr);
            }
            if (error instanceof common_1.ConflictException ||
                error instanceof common_1.BadRequestException ||
                error instanceof common_1.NotFoundException ||
                error instanceof common_1.ForbiddenException ||
                error instanceof common_1.InternalServerErrorException) {
                throw error;
            }
            this.logger.error('Error creating booking hold', error);
            throw new common_1.InternalServerErrorException('Không thể giữ chỗ lúc này. Vui lòng thử lại.');
        }
    }
    async confirmBooking(bookingId, payload) {
        try {
            if (!this.isObjectId(bookingId)) {
                throw new common_1.BadRequestException('bookingId không hợp lệ.');
            }
            const booking = await this.bookingsRepository.findById(bookingId);
            if (!booking)
                throw new common_1.NotFoundException('Đơn hàng không tồn tại');
            if (booking.status === shared_types_1.BookingStatus.CONFIRMED)
                return booking;
            if (booking.status !== shared_types_1.BookingStatus.HELD) {
                throw new common_1.BadRequestException('Trạng thái vé không hợp lệ để xác nhận.');
            }
            if (payload.paidAmount < booking.totalAmount) {
                throw new common_1.BadRequestException('Số tiền thanh toán chưa đủ.');
            }
            booking.status = shared_types_1.BookingStatus.CONFIRMED;
            booking.paymentStatus = shared_types_1.PaymentStatus.PAID;
            booking.paymentMethod = payload.paymentMethod;
            booking.paymentGatewayTransactionId = payload.transactionDateTime;
            booking.heldUntil = undefined;
            booking.ticketCode = await this.generateUniqueTicketCode();
            await this.bookingsRepository.save(booking);
            const seatNumbers = booking.passengers.map((p) => p.seatNumber);
            await this.tripsService.updateSeatStatus(booking.tripId.toString(), {
                seatNumbers,
                status: shared_types_1.SeatStatus.BOOKED,
                bookingId: booking._id.toString(),
            });
            this.eventEmitter.emit('booking.confirmed', booking);
            return booking;
        }
        catch (error) {
            this.logger.error(`Confirm booking ${bookingId} failed`, error);
            throw error;
        }
    }
    async cancelBooking(bookingId, user) {
        try {
            if (!this.isObjectId(bookingId)) {
                throw new common_1.BadRequestException('bookingId không hợp lệ.');
            }
            const booking = await this.bookingsRepository.findById(bookingId);
            if (!booking)
                throw new common_1.NotFoundException('Vé không tồn tại');
            if (user) {
                const bookingOwner = booking.userId?.toString();
                const isAdmin = user.roles.includes(shared_types_1.UserRole.ADMIN);
                if (bookingOwner && bookingOwner !== user.id && !isAdmin) {
                    throw new common_1.ForbiddenException('Không có quyền hủy vé này.');
                }
            }
            if (booking.status === shared_types_1.BookingStatus.CONFIRMED) {
                throw new common_1.BadRequestException('Vé đã thanh toán/đã xác nhận không thể hủy.');
            }
            if (booking.status === shared_types_1.BookingStatus.CANCELLED)
                return booking;
            booking.status = shared_types_1.BookingStatus.CANCELLED;
            if (booking.paymentStatus !== shared_types_1.PaymentStatus.PAID) {
                booking.paymentStatus = shared_types_1.PaymentStatus.FAILED;
            }
            booking.heldUntil = undefined;
            booking.paymentOrderCode = undefined;
            booking.paymentGatewayTransactionId = undefined;
            await this.bookingsRepository.save(booking);
            const seatNumbers = booking.passengers.map((p) => p.seatNumber);
            await this.tripsService.updateSeatStatus(booking.tripId.toString(), {
                seatNumbers,
                status: shared_types_1.SeatStatus.AVAILABLE,
                bookingId: undefined,
            });
            this.eventEmitter.emit('booking.cancelled', booking);
            return booking;
        }
        catch (error) {
            throw error;
        }
    }
    async lookup(payload) {
        const booking = await this.bookingsRepository.findByCodeOrId(payload.identifier);
        if (!booking)
            throw new common_1.NotFoundException('Không tìm thấy vé.');
        if (booking.contactPhone !== payload.contactPhone) {
            throw new common_1.ForbiddenException('Số điện thoại liên hệ không khớp.');
        }
        return booking;
    }
    async getBookingById(bookingId, user) {
        if (!this.isObjectId(bookingId)) {
            throw new common_1.BadRequestException('bookingId không hợp lệ.');
        }
        const booking = await this.bookingsRepository.findByIdWithDetails(bookingId);
        if (!booking)
            throw new common_1.NotFoundException('Đơn hàng không tồn tại');
        if (user) {
            const owner = booking.userId?.toString();
            const isAdmin = user.roles.includes(shared_types_1.UserRole.ADMIN);
            if (owner && owner !== user.id && !isAdmin) {
                throw new common_1.ForbiddenException('Không có quyền xem vé này.');
            }
        }
        return booking;
    }
    async generateUniqueTicketCode() {
        let code = '';
        let exists = true;
        let retries = 0;
        while (exists && retries < 10) {
            code = (0, business_logic_1.generateTicketCode)();
            const check = await this.bookingsRepository.findByCodeOrId(code);
            if (!check)
                exists = false;
            retries++;
        }
        if (exists) {
            throw new common_1.InternalServerErrorException('Lỗi sinh mã vé. Thử lại sau.');
        }
        return code;
    }
    async cancelExpiredHoldSystem(bookingId) {
        if (!this.isObjectId(bookingId))
            return;
        const booking = await this.bookingsRepository.findById(bookingId);
        if (!booking)
            return;
        if (booking.status !== shared_types_1.BookingStatus.HELD)
            return;
        if (!booking.heldUntil)
            return;
        if (new Date(booking.heldUntil).getTime() > Date.now())
            return;
        booking.status = shared_types_1.BookingStatus.CANCELLED;
        booking.paymentStatus = shared_types_1.PaymentStatus.FAILED;
        booking.heldUntil = undefined;
        booking.paymentOrderCode = undefined;
        booking.paymentGatewayTransactionId = undefined;
        await this.bookingsRepository.save(booking);
        const seatNumbers = booking.passengers.map((p) => p.seatNumber);
        await this.tripsService.updateSeatStatus(booking.tripId.toString(), {
            seatNumbers,
            status: shared_types_1.SeatStatus.AVAILABLE,
            bookingId: undefined,
        });
        this.eventEmitter.emit('booking.expired', booking);
    }
    async updateCustomerInfo(bookingId, payload, user) {
        if (!this.isObjectId(bookingId)) {
            throw new common_1.BadRequestException('bookingId không hợp lệ.');
        }
        const booking = await this.bookingsRepository.findById(bookingId);
        if (!booking)
            throw new common_1.NotFoundException('Vé không tồn tại');
        if (user.roles.includes(shared_types_1.UserRole.COMPANY_ADMIN)) {
            const bookingCompanyId = this.extractId(booking.companyId);
            if (bookingCompanyId !== user.companyId) {
                throw new common_1.ForbiddenException('Không có quyền sửa vé của nhà xe khác.');
            }
        }
        booking.contactName = payload.contactName;
        booking.contactPhone = payload.contactPhone;
        return this.bookingsRepository.save(booking);
    }
};
exports.BookingsService = BookingsService;
exports.BookingsService = BookingsService = BookingsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof bookings_repository_1.BookingsRepository !== "undefined" && bookings_repository_1.BookingsRepository) === "function" ? _a : Object, typeof (_b = typeof trips_service_1.TripsService !== "undefined" && trips_service_1.TripsService) === "function" ? _b : Object, typeof (_c = typeof users_service_1.UsersService !== "undefined" && users_service_1.UsersService) === "function" ? _c : Object, typeof (_d = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _d : Object, typeof (_e = typeof event_emitter_1.EventEmitter2 !== "undefined" && event_emitter_1.EventEmitter2) === "function" ? _e : Object])
], BookingsService);


/***/ }),
/* 102 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.OptionalJwtAuthGuard = void 0;
const common_1 = __webpack_require__(1);
const passport_1 = __webpack_require__(15);
let OptionalJwtAuthGuard = class OptionalJwtAuthGuard extends (0, passport_1.AuthGuard)('jwt') {
    handleRequest(err, user, _info, _context) {
        if (err) {
            return false;
        }
        return user;
    }
};
exports.OptionalJwtAuthGuard = OptionalJwtAuthGuard;
exports.OptionalJwtAuthGuard = OptionalJwtAuthGuard = __decorate([
    (0, common_1.Injectable)()
], OptionalJwtAuthGuard);


/***/ }),
/* 103 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var BookingsHoldCleanupService_1;
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.BookingsHoldCleanupService = void 0;
const common_1 = __webpack_require__(1);
const config_1 = __webpack_require__(2);
const bookings_repository_1 = __webpack_require__(78);
const bookings_service_1 = __webpack_require__(101);
let BookingsHoldCleanupService = BookingsHoldCleanupService_1 = class BookingsHoldCleanupService {
    constructor(config, bookingsRepo, bookingsService) {
        this.config = config;
        this.bookingsRepo = bookingsRepo;
        this.bookingsService = bookingsService;
        this.logger = new common_1.Logger(BookingsHoldCleanupService_1.name);
        this.timer = null;
    }
    onModuleInit() {
        const intervalMs = Number(this.config.get('BOOKING_HOLD_CLEANUP_INTERVAL_MS') ?? 30000);
        this.timer = setInterval(() => {
            this.tick().catch((e) => this.logger.error('Hold cleanup tick failed', e instanceof Error ? e.stack : String(e)));
        }, intervalMs);
        this.logger.log(`Hold cleanup started: every ${intervalMs}ms`);
    }
    onModuleDestroy() {
        if (this.timer)
            clearInterval(this.timer);
    }
    async tick() {
        const expired = await this.bookingsRepo.findExpiredHolds(new Date(), 200);
        if (!expired.length)
            return;
        this.logger.log(`Expired holds: ${expired.length} -> cancelling & releasing seats`);
        for (const b of expired) {
            try {
                await this.bookingsService.cancelExpiredHoldSystem(b._id.toString());
            }
            catch (e) {
                this.logger.warn(`Cancel expired hold failed: ${b._id} | ${e instanceof Error ? e.message : String(e)}`);
            }
        }
    }
};
exports.BookingsHoldCleanupService = BookingsHoldCleanupService;
exports.BookingsHoldCleanupService = BookingsHoldCleanupService = BookingsHoldCleanupService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _a : Object, typeof (_b = typeof bookings_repository_1.BookingsRepository !== "undefined" && bookings_repository_1.BookingsRepository) === "function" ? _b : Object, typeof (_c = typeof bookings_service_1.BookingsService !== "undefined" && bookings_service_1.BookingsService) === "function" ? _c : Object])
], BookingsHoldCleanupService);


/***/ }),
/* 104 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UsersController = void 0;
const common_1 = __webpack_require__(1);
const sharedTypes = __importStar(__webpack_require__(32));
const validation_1 = __webpack_require__(47);
const jwt_auth_guard_1 = __webpack_require__(63);
const roles_guard_1 = __webpack_require__(65);
const current_user_decorator_1 = __webpack_require__(88);
const roles_decorator_1 = __webpack_require__(66);
const zod_validation_pipe_1 = __webpack_require__(67);
const users_service_1 = __webpack_require__(77);
let UsersController = class UsersController {
    constructor(usersService) {
        this.usersService = usersService;
    }
    async getMyProfile(user) {
        const fullUser = await this.usersService.findById(user.id);
        if (!fullUser) {
            throw new common_1.NotFoundException('Không tìm thấy thông tin người dùng.');
        }
        return this.usersService.sanitizeUser(fullUser);
    }
    async updateMyProfile(user, payload) {
        return this.usersService.updateProfile(user.id, payload);
    }
    async changeMyPassword(user, payload) {
        return this.usersService.changePassword(user.id, payload);
    }
    async getAllUsersForAdmin() {
        return this.usersService.findAllForAdmin();
    }
    async updateUserStatus(userId, payload) {
        return this.usersService.updateUserStatus(userId, payload.isBanned);
    }
    getMyBookings(user) {
        return this.usersService.findUserBookings(user.id);
    }
    async getUserProfile(targetUserId, user) {
        const isAdmin = user.roles.includes(sharedTypes.UserRole.ADMIN);
        const isOwner = user.id === targetUserId;
        if (!isAdmin && !isOwner) {
            throw new common_1.ForbiddenException('Bạn không có quyền xem thông tin này.');
        }
        const fullUser = await this.usersService.findById(targetUserId);
        if (!fullUser)
            throw new common_1.NotFoundException('Người dùng không tồn tại.');
        return this.usersService.sanitizeUser(fullUser);
    }
};
exports.UsersController = UsersController;
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Get)('me'),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _b : Object]),
    __metadata("design:returntype", typeof (_c = typeof Promise !== "undefined" && Promise) === "function" ? _c : Object)
], UsersController.prototype, "getMyProfile", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Patch)('me'),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.UpdateUserSchema)),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_d = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _d : Object, typeof (_e = typeof sharedTypes !== "undefined" && sharedTypes.UpdateUserPayload) === "function" ? _e : Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "updateMyProfile", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Patch)('me/change-password'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.ChangePasswordSchema)),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_f = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _f : Object, typeof (_g = typeof sharedTypes !== "undefined" && sharedTypes.ChangePasswordPayload) === "function" ? _g : Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "changeMyPassword", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.ADMIN),
    (0, common_1.Get)('admin/all'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "getAllUsersForAdmin", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.ADMIN),
    (0, common_1.Patch)('admin/:userId/status'),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.UpdateUserStatusSchema)),
    __param(0, (0, common_1.Param)('userId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_h = typeof sharedTypes !== "undefined" && sharedTypes.UpdateUserStatusPayload) === "function" ? _h : Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "updateUserStatus", null);
__decorate([
    (0, common_1.Get)('me/bookings'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_j = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _j : Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "getMyBookings", null);
__decorate([
    (0, common_1.Get)(':userId'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    __param(0, (0, common_1.Param)('userId')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_k = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _k : Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "getUserProfile", null);
exports.UsersController = UsersController = __decorate([
    (0, common_1.Controller)('users'),
    __metadata("design:paramtypes", [typeof (_a = typeof users_service_1.UsersService !== "undefined" && users_service_1.UsersService) === "function" ? _a : Object])
], UsersController);


/***/ }),
/* 105 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AuthController = void 0;
const common_1 = __webpack_require__(1);
const validation_1 = __webpack_require__(47);
const zod_validation_pipe_1 = __webpack_require__(67);
const url_builder_service_1 = __webpack_require__(106);
const auth_service_1 = __webpack_require__(107);
const config_1 = __webpack_require__(2);
let AuthController = class AuthController {
    constructor(authService, urlBuilderService, configService) {
        this.authService = authService;
        this.urlBuilderService = urlBuilderService;
        this.configService = configService;
    }
    async register(payload) {
        return this.authService.register(payload);
    }
    async login(payload) {
        return this.authService.login(payload);
    }
    async verifyEmail(token, res) {
        try {
            const result = await this.authService.verifyEmail(token);
            const url = this.urlBuilderService.buildVerificationResultUrl(true, 'EmailVerified', result.accessToken);
            return res.redirect(302, url);
        }
        catch (error) {
            const url = this.urlBuilderService.buildVerificationResultUrl(false, 'VerificationFailed');
            return res.redirect(302, url);
        }
    }
    async verifyEmailRedirect(token, req, res) {
        if (!token)
            return res.status(400).send('Missing token');
        const expoHost = this.configService.get('EXPO_HOST') ?? '192.168.1.14';
        const expoPort = this.configService.get('EXPO_PORT') ?? '8081';
        const webBase = this.configService.get('WEB_URL') ?? 'http://localhost:5173';
        const webUrl = `${webBase}/verify-email?token=${encodeURIComponent(token)}`;
        const expoUrl = `exp://${expoHost}:${expoPort}/--/verify-email?token=${encodeURIComponent(token)}`;
        const expoPath = `//${expoHost}:${expoPort}/--/verify-email?token=${encodeURIComponent(token)}`;
        const androidIntentUrl = `intent:${expoPath}#Intent;scheme=exp;package=host.exp.exponent;end`;
        const ua = (req.headers['user-agent'] || '').toLowerCase();
        const isMobile = /android|iphone|ipad|ipod/.test(ua);
        const isAndroid = /android/.test(ua);
        if (!isMobile)
            return res.redirect(302, webUrl);
        const openUrl = isAndroid ? androidIntentUrl : expoUrl;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        return res.status(200).send(`
<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Verify Email</title>
</head>
<body style="font-family: system-ui; padding: 18px;">
  <h3>Đang mở ứng dụng để xác thực…</h3>

  <p style="opacity:.8; margin-top:8px;">
    Nếu app không tự mở, bấm nút bên dưới.
  </p>

  <p>
    <a href="${openUrl}"
      style="display:inline-block;padding:14px 18px;background:#2563eb;color:#fff;border-radius:12px;text-decoration:none;font-weight:700;">
      Mở trong Expo Go
    </a>
  </p>

  <p style="margin-top:16px;">
    <a href="${webUrl}" style="font-weight:700;">Xác thực trên Web</a>
  </p>

  <p style="margin-top:14px;font-size:13px;opacity:.7;">
    Nếu mở từ Gmail mà không được: bấm <b>⋮</b> → <b>Mở trong trình duyệt</b>, rồi thử lại.
  </p>

  <script>
    (function () {
      var openUrl = ${JSON.stringify(openUrl)};
      var webUrl  = ${JSON.stringify(webUrl)};
      var start = Date.now();
      var FALLBACK_MS = 1200;

      // auto mở app
      window.location.replace(openUrl);

      // fallback về web nếu app không mở
      setTimeout(function () {
        if (Date.now() - start < FALLBACK_MS + 300) {
          window.location.replace(webUrl);
        }
      }, FALLBACK_MS);
    })();
  </script>
</body>
</html>
`);
    }
    async verifyEmailApi(token) {
        if (!token) {
            throw new common_1.BadRequestException('Missing token');
        }
        try {
            const result = await this.authService.verifyEmail(token);
            return {
                ok: true,
                message: 'Xác thực email thành công.',
                accessToken: result.accessToken,
            };
        }
        catch (error) {
            throw new common_1.BadRequestException('Xác thực thất bại');
        }
    }
    async resendEmail(payload) {
        await this.authService.requestResendVerificationEmail(payload.email);
        return { message: 'Nếu email hợp lệ, mã xác thực mới đã được gửi đi.' };
    }
    async forgotPassword(payload) {
        await this.authService.requestPasswordReset(payload);
        return { message: 'Nếu email tồn tại, hướng dẫn reset sẽ được gửi đi.' };
    }
    async validateResetToken(token) {
        if (!token)
            throw new common_1.BadRequestException('Token không được cung cấp.');
        const result = await this.authService.validatePasswordResetToken(token);
        if (!result.isValid) {
            throw new common_1.BadRequestException(result.message || 'Token không hợp lệ.');
        }
        return result;
    }
    async resetPassword(payload) {
        await this.authService.resetPassword(payload);
        return { message: 'Mật khẩu đã được đặt lại thành công.' };
    }
    async resetPasswordRedirect(token, req, res) {
        if (!token)
            return res.status(400).send('Missing token');
        const expoHost = this.configService.get('EXPO_HOST') ?? '192.168.1.14';
        const expoPort = this.configService.get('EXPO_PORT') ?? '8081';
        const webBase = this.configService.get('WEB_URL') ?? 'http://localhost:5173';
        const webUrl = `${webBase}/reset-password?token=${encodeURIComponent(token)}`;
        const expoUrl = `exp://${expoHost}:${expoPort}/--/reset-password?token=${encodeURIComponent(token)}`;
        const expoPath = `//${expoHost}:${expoPort}/--/reset-password?token=${encodeURIComponent(token)}`;
        const androidIntentUrl = `intent:${expoPath}#Intent;scheme=exp;package=host.exp.exponent;end`;
        const ua = (req.headers['user-agent'] || '').toLowerCase();
        const isMobile = /android|iphone|ipad|ipod/.test(ua);
        const isAndroid = /android/.test(ua);
        if (!isMobile)
            return res.redirect(302, webUrl);
        const openUrl = isAndroid ? androidIntentUrl : expoUrl;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        return res.status(200).send(`
<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Reset Password</title>
</head>
<body style="font-family: system-ui; padding: 18px;">
  <h3>Đang mở ứng dụng để đặt lại mật khẩu…</h3>

  <p style="opacity:.8; margin-top:8px;">
    Nếu app không tự mở, bấm nút bên dưới.
  </p>

  <p>
    <a href="${openUrl}"
      style="display:inline-block;padding:14px 18px;background:#2563eb;color:#fff;border-radius:12px;text-decoration:none;font-weight:700;">
      Mở trong Expo Go
    </a>
  </p>

  <p style="margin-top:12px;font-size:13px;opacity:.75;">
    Nếu vẫn không mở được: bấm <b>⋮</b> → <b>Mở trong trình duyệt</b>, rồi thử lại.
  </p>

  <p style="margin-top:14px;">
    <a href="${webUrl}" style="font-weight:700;">Reset trên Web</a>
  </p>

  <script>
    (function () {
      var openUrl = ${JSON.stringify(openUrl)};
      var webUrl  = ${JSON.stringify(webUrl)};
      var start = Date.now();
      var FALLBACK_MS = 1200;

      // auto mở app
      window.location.replace(openUrl);

      // fallback về web nếu app không mở
      setTimeout(function () {
        if (Date.now() - start < FALLBACK_MS + 300) {
          window.location.replace(webUrl);
        }
      }, FALLBACK_MS);
    })();
  </script>
</body>
</html>
  `);
    }
    async validateActivationToken(token) {
        if (!token)
            throw new common_1.BadRequestException('Token không được cung cấp.');
        const result = await this.authService.validateActivationToken(token);
        if (!result.isValid) {
            throw new common_1.BadRequestException(result.message || 'Token không hợp lệ.');
        }
        return result;
    }
    async activateAccount(payload) {
        if (!payload.token || !payload.newPassword) {
            throw new common_1.BadRequestException('Thiếu token hoặc mật khẩu.');
        }
        return this.authService.activateAccount(payload);
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, common_1.Post)('register'),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.RegisterSchema)),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "register", null);
__decorate([
    (0, common_1.Post)('login'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.LoginSchema)),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    (0, common_1.Get)('verify-email'),
    __param(0, (0, common_1.Query)('token')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "verifyEmail", null);
__decorate([
    (0, common_1.Get)('verify-email-redirect'),
    __param(0, (0, common_1.Query)('token')),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "verifyEmailRedirect", null);
__decorate([
    (0, common_1.Get)('verify-email-api'),
    __param(0, (0, common_1.Query)('token')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "verifyEmailApi", null);
__decorate([
    (0, common_1.Post)('resend-verification-email'),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.ResendVerificationSchema)),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "resendEmail", null);
__decorate([
    (0, common_1.Post)('forgot-password'),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.ForgotPasswordSchema)),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "forgotPassword", null);
__decorate([
    (0, common_1.Get)('validate-reset-token'),
    __param(0, (0, common_1.Query)('token')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "validateResetToken", null);
__decorate([
    (0, common_1.Post)('reset-password'),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.ResetPasswordSchema)),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "resetPassword", null);
__decorate([
    (0, common_1.Get)('reset-password-redirect'),
    __param(0, (0, common_1.Query)('token')),
    __param(1, (0, common_1.Req)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "resetPasswordRedirect", null);
__decorate([
    (0, common_1.Get)('validate-activation-token'),
    __param(0, (0, common_1.Query)('token')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "validateActivationToken", null);
__decorate([
    (0, common_1.Post)('activate-account'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "activateAccount", null);
exports.AuthController = AuthController = __decorate([
    (0, common_1.Controller)('auth'),
    __metadata("design:paramtypes", [typeof (_a = typeof auth_service_1.AuthService !== "undefined" && auth_service_1.AuthService) === "function" ? _a : Object, typeof (_b = typeof url_builder_service_1.UrlBuilderService !== "undefined" && url_builder_service_1.UrlBuilderService) === "function" ? _b : Object, typeof (_c = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _c : Object])
], AuthController);


/***/ }),
/* 106 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UrlBuilderService = void 0;
const common_1 = __webpack_require__(1);
const config_1 = __webpack_require__(2);
const business_logic_1 = __webpack_require__(16);
let UrlBuilderService = class UrlBuilderService {
    constructor(configService) {
        this.configService = configService;
        this.clientBaseUrl = this.configService.get('CLIENT_URL', 'http://localhost:5173');
        this.verificationResultPath = this.configService.get('CLIENT_VERIFICATION_RESULT_PATH', '/auth/verification-result');
    }
    buildVerificationResultUrl(success, messageKey, accessToken) {
        return (0, business_logic_1.constructVerificationUrl)(this.clientBaseUrl, this.verificationResultPath, success, messageKey, accessToken);
    }
};
exports.UrlBuilderService = UrlBuilderService;
exports.UrlBuilderService = UrlBuilderService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _a : Object])
], UrlBuilderService);


/***/ }),
/* 107 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var AuthService_1;
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AuthService = void 0;
const common_1 = __webpack_require__(1);
const config_1 = __webpack_require__(2);
const event_emitter_1 = __webpack_require__(5);
const business_logic_1 = __webpack_require__(16);
const shared_types_1 = __webpack_require__(32);
const users_service_1 = __webpack_require__(77);
const token_service_1 = __webpack_require__(108);
const FORGOT_PASSWORD_COOLDOWN_MS = 30_000;
let AuthService = AuthService_1 = class AuthService {
    constructor(usersService, eventEmitter, configService, tokenService) {
        this.usersService = usersService;
        this.eventEmitter = eventEmitter;
        this.configService = configService;
        this.tokenService = tokenService;
        this.logger = new common_1.Logger(AuthService_1.name);
        this.forgotPasswordLastReq = new Map();
    }
    async validateUser(identifier, pass) {
        const identifierLower = identifier.toLowerCase();
        let user = null;
        if (identifier.includes('@')) {
            user = await this.usersService.findOneByEmail(identifierLower);
        }
        else {
            user = await this.usersService.findOneByPhone(identifier);
        }
        if (!user)
            return null;
        if (!user.passwordHash)
            return null;
        const isMatch = await (0, business_logic_1.comparePassword)(pass, user.passwordHash);
        return isMatch ? user : null;
    }
    async register(payload) {
        const emailLower = payload.email.toLowerCase();
        const existingUser = await this.usersService.findOneByEmail(emailLower);
        if (existingUser) {
            if (!existingUser.isEmailVerified &&
                existingUser.emailVerificationToken) {
                await this.requestResendVerificationEmail(existingUser.email);
                return {
                    message: 'Email đã tồn tại nhưng chưa xác thực. Đã gửi lại email kích hoạt.',
                };
            }
            throw new common_1.ConflictException('Email đã được sử dụng.');
        }
        const existingPhone = await this.usersService.findOneByPhone(payload.phone);
        if (existingPhone) {
            throw new common_1.ConflictException('Số điện thoại đã được sử dụng.');
        }
        const verificationToken = (0, business_logic_1.generateRandomToken)();
        const hashedPassword = await (0, business_logic_1.hashPassword)(payload.password);
        const newUser = await this.usersService.create({
            ...payload,
            email: emailLower,
            passwordHash: hashedPassword,
            roles: [shared_types_1.UserRole.USER],
            isEmailVerified: false,
            emailVerificationToken: verificationToken,
            emailVerificationExpires: new Date(Date.now() + business_logic_1.AUTH_CONSTANTS.DEFAULTS.EMAIL_VERIFICATION_EXPIRATION_MS),
        });
        this.eventEmitter.emit('user.registered', {
            email: newUser.email,
            name: newUser.name,
            token: verificationToken,
        });
        return {
            message: 'Đăng ký thành công. Vui lòng kiểm tra email để xác thực.',
        };
    }
    async requestResendVerificationEmail(email) {
        const emailLower = email.toLowerCase();
        const user = await this.usersService.findOneByEmail(emailLower);
        if (!user) {
            this.logger.warn(`Resend request for non-existent: ${emailLower}`);
            return;
        }
        if (user.isEmailVerified) {
            throw new common_1.BadRequestException('Email này đã được xác thực trước đó.');
        }
        const newToken = (0, business_logic_1.generateRandomToken)();
        const raw = this.configService.get('EMAIL_VERIFICATION_TOKEN_EXPIRES_IN_MS');
        const expiresMs = Number(raw ?? 86400000);
        const safeMs = Number.isFinite(expiresMs) && expiresMs > 0 ? expiresMs : 86400000;
        const expires = new Date(Date.now() + safeMs);
        await this.usersService.updateVerificationInfo(user._id.toString(), {
            token: newToken,
            expires,
        });
        this.eventEmitter.emit('user.resend_verification', {
            email: user.email,
            name: user.name,
            token: newToken,
        });
        this.logger.log(`Resent verification email to ${user.email}`);
    }
    async login(payload) {
        const { identifier, password } = payload;
        let user = null;
        if (identifier.includes('@')) {
            user = await this.usersService.findOneByEmail(identifier.toLowerCase());
        }
        else {
            user = await this.usersService.findOneByPhone(identifier);
        }
        if (!user) {
            throw new common_1.UnauthorizedException('Thông tin đăng nhập người dùng không chính xác.');
        }
        const passToCompare = user.passwordHash;
        if (!passToCompare) {
            throw new common_1.UnauthorizedException('Tài khoản không hỗ trợ đăng nhập mật khẩu.');
        }
        const isPasswordValid = await (0, business_logic_1.comparePassword)(password, passToCompare);
        if (!isPasswordValid)
            throw new common_1.UnauthorizedException('Thông tin đăng nhập không chính xác.');
        if (user.isBanned)
            throw new common_1.UnauthorizedException('Tài khoản bị khóa.');
        if (!user.isEmailVerified)
            throw new common_1.UnauthorizedException('Tài khoản chưa xác thực email.');
        await this.usersService.updateLastLogin(user._id.toString());
        const sanitizedUser = this.usersService.sanitizeUser(user);
        const accessToken = this.tokenService.generateAccessToken(user);
        return {
            accessToken,
            user: this.usersService.sanitizeUser(user),
        };
    }
    async verifyEmail(token) {
        const user = await this.usersService.verifyEmailToken(token);
        if (!user)
            throw new common_1.BadRequestException('Token không hợp lệ hoặc hết hạn.');
        const accessToken = this.tokenService.generateAccessToken(user);
        return {
            accessToken,
            user: this.usersService.sanitizeUser(user),
        };
    }
    async validatePasswordResetToken(token) {
        const user = await this.usersService.findOneByResetToken(token);
        if (!user) {
            return { isValid: false, message: 'Token không hợp lệ hoặc đã sử dụng.' };
        }
        if (user.passwordResetExpires &&
            user.passwordResetExpires.getTime() < Date.now()) {
            return { isValid: false, message: 'Token đã hết hạn.' };
        }
        return { isValid: true, email: user.email };
    }
    async validateActivationToken(token) {
        const user = await this.usersService.findOneByActivationToken(token);
        if (!user) {
            return { isValid: false, message: 'Token không hợp lệ hoặc đã hết hạn.' };
        }
        let companyName = 'Chưa cập nhật';
        if (user.companyId && typeof user.companyId === 'object') {
            const companyDoc = user.companyId;
            if ('name' in companyDoc) {
                companyName = companyDoc.name;
            }
        }
        return {
            isValid: true,
            userName: user.name,
            companyName: companyName,
        };
    }
    async requestPasswordReset(payload) {
        const emailKey = payload.email.trim().toLowerCase();
        const now = Date.now();
        const last = this.forgotPasswordLastReq.get(emailKey) ?? 0;
        if (now - last < FORGOT_PASSWORD_COOLDOWN_MS) {
            this.logger.warn(`Forgot password throttled for: ${emailKey}`);
            return;
        }
        this.forgotPasswordLastReq.set(emailKey, now);
        const user = await this.usersService.findOneByEmail(emailKey);
        if (!user)
            return;
        const token = (0, business_logic_1.generateRandomToken)();
        const expires = new Date(Date.now() + business_logic_1.AUTH_CONSTANTS.DEFAULTS.PASSWORD_RESET_EXPIRATION_MS);
        await this.usersService.setResetToken(user._id.toString(), token, expires);
        await this.usersService.updateLastLogin(user._id.toString());
        this.eventEmitter.emit('user.forgot_password', {
            email: user.email,
            name: user.name,
            token,
        });
    }
    async resetPassword(payload) {
        const hashedPassword = await (0, business_logic_1.hashPassword)(payload.newPassword);
        const result = await this.usersService.resetPasswordWithToken(payload.token, hashedPassword);
        if (!result)
            throw new common_1.BadRequestException('Token không hợp lệ hoặc hết hạn.');
    }
    async activateAccount(payload) {
        const user = await this.usersService.findOneByActivationToken(payload.token);
        if (!user) {
            throw new common_1.BadRequestException('Token kích hoạt không hợp lệ hoặc đã hết hạn.');
        }
        const hashedPassword = await (0, business_logic_1.hashPassword)(payload.newPassword);
        user.passwordHash = hashedPassword;
        user.isEmailVerified = true;
        user.accountActivationToken = undefined;
        user.accountActivationExpires = undefined;
        const savedUser = await this.usersService.save(user);
        return {
            accessToken: this.tokenService.generateAccessToken(savedUser),
            user: this.usersService.sanitizeUser(savedUser),
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = AuthService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)((0, common_1.forwardRef)(() => users_service_1.UsersService))),
    __metadata("design:paramtypes", [typeof (_a = typeof users_service_1.UsersService !== "undefined" && users_service_1.UsersService) === "function" ? _a : Object, typeof (_b = typeof event_emitter_1.EventEmitter2 !== "undefined" && event_emitter_1.EventEmitter2) === "function" ? _b : Object, typeof (_c = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _c : Object, typeof (_d = typeof token_service_1.TokenService !== "undefined" && token_service_1.TokenService) === "function" ? _d : Object])
], AuthService);


/***/ }),
/* 108 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.TokenService = void 0;
const common_1 = __webpack_require__(1);
const jwt_1 = __webpack_require__(14);
const crypto_1 = __webpack_require__(19);
let TokenService = class TokenService {
    constructor(jwtService) {
        this.jwtService = jwtService;
    }
    generateAccessToken(user) {
        const payload = {
            email: user.email,
            sub: user._id.toString(),
            roles: user.roles,
            companyId: user.companyId?.toString(),
        };
        return this.jwtService.sign(payload);
    }
    generateRandomToken(length = 32) {
        return (0, crypto_1.randomBytes)(length).toString('hex');
    }
};
exports.TokenService = TokenService;
exports.TokenService = TokenService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof jwt_1.JwtService !== "undefined" && jwt_1.JwtService) === "function" ? _a : Object])
], TokenService);


/***/ }),
/* 109 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.JwtStrategy = void 0;
const common_1 = __webpack_require__(1);
const config_1 = __webpack_require__(2);
const passport_1 = __webpack_require__(15);
const passport_jwt_1 = __webpack_require__(110);
const users_service_1 = __webpack_require__(77);
let JwtStrategy = class JwtStrategy extends (0, passport_1.PassportStrategy)(passport_jwt_1.Strategy) {
    constructor(configService, usersService) {
        super({
            jwtFromRequest: passport_jwt_1.ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.get('JWT_SECRET'),
        });
        this.configService = configService;
        this.usersService = usersService;
    }
    async validate(payload) {
        const user = await this.usersService.findById(payload.sub);
        if (!user) {
            throw new common_1.UnauthorizedException('Người dùng không tồn tại.');
        }
        if (user.isBanned) {
            throw new common_1.UnauthorizedException('Tài khoản đã bị khóa.');
        }
        return {
            id: user._id.toString(),
            userId: user._id.toString(),
            email: user.email,
            name: user.name,
            phone: user.phone,
            roles: user.roles,
            companyId: user.companyId?.toString(),
            isEmailVerified: user.isEmailVerified,
        };
    }
};
exports.JwtStrategy = JwtStrategy;
exports.JwtStrategy = JwtStrategy = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)((0, common_1.forwardRef)(() => users_service_1.UsersService))),
    __metadata("design:paramtypes", [typeof (_a = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _a : Object, typeof (_b = typeof users_service_1.UsersService !== "undefined" && users_service_1.UsersService) === "function" ? _b : Object])
], JwtStrategy);


/***/ }),
/* 110 */
/***/ ((module) => {

"use strict";
module.exports = require("passport-jwt");

/***/ }),
/* 111 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.TokenModule = void 0;
const common_1 = __webpack_require__(1);
const config_1 = __webpack_require__(2);
const jwt_1 = __webpack_require__(14);
const business_logic_1 = __webpack_require__(16);
const token_service_1 = __webpack_require__(108);
let TokenModule = class TokenModule {
};
exports.TokenModule = TokenModule;
exports.TokenModule = TokenModule = __decorate([
    (0, common_1.Module)({
        imports: [
            jwt_1.JwtModule.registerAsync({
                imports: [config_1.ConfigModule],
                useFactory: (configService) => {
                    const expiresInRaw = configService.get('JWT_EXPIRATION_TIME', business_logic_1.AUTH_CONSTANTS.DEFAULTS.JWT_EXPIRATION_TIME);
                    return {
                        secret: configService.getOrThrow('JWT_SECRET'),
                        signOptions: {
                            expiresIn: expiresInRaw,
                        },
                    };
                },
                inject: [config_1.ConfigService],
            }),
        ],
        providers: [token_service_1.TokenService],
        exports: [token_service_1.TokenService],
    })
], TokenModule);


/***/ }),
/* 112 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CommonModule = void 0;
const common_1 = __webpack_require__(1);
const config_1 = __webpack_require__(2);
const core_1 = __webpack_require__(3);
const http_exception_filter_1 = __webpack_require__(113);
const transform_interceptor_1 = __webpack_require__(114);
const admin_login_logger_middleware_1 = __webpack_require__(116);
const url_builder_service_1 = __webpack_require__(106);
let CommonModule = class CommonModule {
    configure(consumer) {
        consumer.apply(admin_login_logger_middleware_1.AdminLoginLoggerMiddleware).forRoutes('*');
    }
};
exports.CommonModule = CommonModule;
exports.CommonModule = CommonModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        imports: [config_1.ConfigModule],
        providers: [
            url_builder_service_1.UrlBuilderService,
            {
                provide: core_1.APP_FILTER,
                useClass: http_exception_filter_1.AllExceptionsFilter,
            },
            {
                provide: core_1.APP_INTERCEPTOR,
                useClass: transform_interceptor_1.TransformInterceptor,
            },
        ],
        exports: [url_builder_service_1.UrlBuilderService],
    })
], CommonModule);


/***/ }),
/* 113 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var AllExceptionsFilter_1;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AllExceptionsFilter = void 0;
const common_1 = __webpack_require__(1);
let AllExceptionsFilter = AllExceptionsFilter_1 = class AllExceptionsFilter {
    constructor() {
        this.logger = new common_1.Logger(AllExceptionsFilter_1.name);
    }
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const request = ctx.getRequest();
        const status = exception instanceof common_1.HttpException
            ? exception.getStatus()
            : common_1.HttpStatus.INTERNAL_SERVER_ERROR;
        const exceptionResponse = exception instanceof common_1.HttpException
            ? exception.getResponse()
            : { message: 'Internal server error' };
        let errorMessage = 'Unknown error';
        let errorDetail;
        if (typeof exceptionResponse === 'string') {
            errorMessage = exceptionResponse;
            errorDetail = exceptionResponse;
        }
        else if (typeof exceptionResponse === 'object' &&
            exceptionResponse !== null) {
            const resObj = exceptionResponse;
            if ('message' in resObj) {
                errorMessage = resObj.message;
            }
            if ('errors' in resObj && resObj.errors) {
                errorDetail = resObj.errors;
            }
            else {
                errorDetail = errorMessage;
            }
        }
        if (status === common_1.HttpStatus.INTERNAL_SERVER_ERROR) {
            this.logger.error(`[500] ${request.method} ${request.url}`, exception instanceof Error ? exception.stack : String(exception));
        }
        else {
            this.logger.warn(`[${status}] ${request.method} ${request.url} | Error: ${JSON.stringify(errorDetail)}`);
        }
        const apiError = {
            statusCode: status,
            timestamp: new Date().toISOString(),
            path: request.url,
            message: errorDetail || errorMessage,
        };
        response.status(status).json(apiError);
    }
};
exports.AllExceptionsFilter = AllExceptionsFilter;
exports.AllExceptionsFilter = AllExceptionsFilter = AllExceptionsFilter_1 = __decorate([
    (0, common_1.Catch)()
], AllExceptionsFilter);


/***/ }),
/* 114 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.TransformInterceptor = void 0;
const common_1 = __webpack_require__(1);
const business_logic_1 = __webpack_require__(16);
const operators_1 = __webpack_require__(115);
let TransformInterceptor = class TransformInterceptor {
    intercept(context, next) {
        return next.handle().pipe((0, operators_1.map)((data) => {
            const response = context.switchToHttp().getResponse();
            if (data instanceof common_1.StreamableFile || response.headersSent) {
                return data;
            }
            const statusCode = response.statusCode;
            let message = 'Success';
            let finalData = data;
            if (data && typeof data === 'object' && !Array.isArray(data)) {
                if ('message' in data && 'data' in data) {
                    const explicitRes = data;
                    message = explicitRes.message;
                    finalData = explicitRes.data;
                }
                else if ('message' in data && Object.keys(data).length === 1) {
                    const explicitRes = data;
                    message = explicitRes.message;
                    finalData = null;
                }
            }
            return {
                statusCode,
                message,
                data: (0, business_logic_1.transformMongoId)(finalData),
            };
        }));
    }
};
exports.TransformInterceptor = TransformInterceptor;
exports.TransformInterceptor = TransformInterceptor = __decorate([
    (0, common_1.Injectable)()
], TransformInterceptor);


/***/ }),
/* 115 */
/***/ ((module) => {

"use strict";
module.exports = require("rxjs/operators");

/***/ }),
/* 116 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AdminLoginLoggerMiddleware = void 0;
const common_1 = __webpack_require__(1);
let AdminLoginLoggerMiddleware = class AdminLoginLoggerMiddleware {
    constructor() {
        this.logger = new common_1.Logger('AccessLog');
    }
    use(req, res, next) {
        const sourceHeader = req.headers['x-request-source'];
        if (sourceHeader === 'admin-portal' && req.path.includes('login')) {
            this.logger.log(`[ADMIN] Login attempt | IP: ${req.ip} | Agent: ${req.headers['user-agent']}`);
        }
        next();
    }
};
exports.AdminLoginLoggerMiddleware = AdminLoginLoggerMiddleware;
exports.AdminLoginLoggerMiddleware = AdminLoginLoggerMiddleware = __decorate([
    (0, common_1.Injectable)()
], AdminLoginLoggerMiddleware);


/***/ }),
/* 117 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UploadModule = void 0;
const common_1 = __webpack_require__(1);
const upload_controller_1 = __webpack_require__(118);
let UploadModule = class UploadModule {
};
exports.UploadModule = UploadModule;
exports.UploadModule = UploadModule = __decorate([
    (0, common_1.Module)({
        controllers: [upload_controller_1.UploadController],
    })
], UploadModule);


/***/ }),
/* 118 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UploadController = void 0;
const common_1 = __webpack_require__(1);
const config_1 = __webpack_require__(2);
const platform_express_1 = __webpack_require__(119);
const multer_1 = __webpack_require__(120);
const path_1 = __webpack_require__(10);
const jwt_auth_guard_1 = __webpack_require__(63);
let UploadController = class UploadController {
    constructor(configService) {
        this.configService = configService;
    }
    uploadLogo(file) {
        if (!file)
            throw new common_1.BadRequestException('File không hợp lệ');
        const baseUrl = this.configService.get('API_BASE_URL');
        const serverUrl = baseUrl.split('/api')[0];
        return {
            url: `${serverUrl}/api/uploads/${file.filename}`,
        };
    }
};
exports.UploadController = UploadController;
__decorate([
    (0, common_1.Post)('company-logo'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', {
        storage: (0, multer_1.diskStorage)({
            destination: './uploads',
            filename: (req, file, callback) => {
                const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
                const ext = (0, path_1.extname)(file.originalname);
                callback(null, `logo-${uniqueSuffix}${ext}`);
            },
        }),
        limits: { fileSize: 5 * 1024 * 1024 },
        fileFilter: (req, file, callback) => {
            if (!file.mimetype.match(/\/(jpg|jpeg|png|webp)$/)) {
                return callback(new common_1.BadRequestException('Chỉ chấp nhận file ảnh (jpg, jpeg, png, webp)'), false);
            }
            callback(null, true);
        },
    })),
    __param(0, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_c = typeof Express !== "undefined" && (_b = Express.Multer) !== void 0 && _b.File) === "function" ? _c : Object]),
    __metadata("design:returntype", void 0)
], UploadController.prototype, "uploadLogo", null);
exports.UploadController = UploadController = __decorate([
    (0, common_1.Controller)('uploads'),
    __metadata("design:paramtypes", [typeof (_a = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _a : Object])
], UploadController);


/***/ }),
/* 119 */
/***/ ((module) => {

"use strict";
module.exports = require("@nestjs/platform-express");

/***/ }),
/* 120 */
/***/ ((module) => {

"use strict";
module.exports = require("multer");

/***/ }),
/* 121 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DashboardModule = void 0;
const common_1 = __webpack_require__(1);
const config_1 = __webpack_require__(2);
const mongoose_1 = __webpack_require__(6);
const booking_schema_1 = __webpack_require__(79);
const dashboard_controller_1 = __webpack_require__(122);
const dashboard_repository_1 = __webpack_require__(125);
const dashboard_service_1 = __webpack_require__(124);
const company_schema_1 = __webpack_require__(80);
const trip_schema_1 = __webpack_require__(81);
const user_schema_1 = __webpack_require__(82);
let DashboardModule = class DashboardModule {
};
exports.DashboardModule = DashboardModule;
exports.DashboardModule = DashboardModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeature([
                { name: company_schema_1.CompanyDefinition.name, schema: company_schema_1.CompanySchema },
                { name: user_schema_1.UserDefinition.name, schema: user_schema_1.UserSchema },
                { name: booking_schema_1.BookingDefinition.name, schema: booking_schema_1.BookingSchema },
                { name: trip_schema_1.TripDefinition.name, schema: trip_schema_1.TripSchema },
            ]),
        ],
        controllers: [dashboard_controller_1.DashboardController],
        providers: [dashboard_service_1.DashboardService, dashboard_repository_1.DashboardRepository],
    })
], DashboardModule);


/***/ }),
/* 122 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DashboardController = void 0;
const common_1 = __webpack_require__(1);
const express_1 = __webpack_require__(123);
const sharedTypes = __importStar(__webpack_require__(32));
const validation_1 = __webpack_require__(47);
const jwt_auth_guard_1 = __webpack_require__(63);
const roles_guard_1 = __webpack_require__(65);
const roles_decorator_1 = __webpack_require__(66);
const zod_validation_pipe_1 = __webpack_require__(67);
const dashboard_service_1 = __webpack_require__(124);
let DashboardController = class DashboardController {
    constructor(dashboardService) {
        this.dashboardService = dashboardService;
    }
    async getAdminStats() {
        return this.dashboardService.getAdminStats();
    }
    async getFinancialReport(query) {
        return this.dashboardService.getFinancialReport(query);
    }
    async exportExcel(query, res) {
        const buffer = await this.dashboardService.exportRevenueToExcel(query);
        res.set({
            'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'Content-Disposition': 'attachment; filename=Bao_Cao_Doanh_Thu_OBTP.xlsx',
            'Content-Length': buffer.length,
        });
        res.end(buffer);
    }
};
exports.DashboardController = DashboardController;
__decorate([
    (0, common_1.Get)('stats'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DashboardController.prototype, "getAdminStats", null);
__decorate([
    (0, common_1.Get)('finance-report'),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.FinanceReportQuerySchema)),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof sharedTypes !== "undefined" && sharedTypes.FinanceReportQuery) === "function" ? _b : Object]),
    __metadata("design:returntype", Promise)
], DashboardController.prototype, "getFinancialReport", null);
__decorate([
    (0, common_1.Get)('finance-report/export'),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.FinanceReportQuerySchema)),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_c = typeof sharedTypes !== "undefined" && sharedTypes.FinanceReportQuery) === "function" ? _c : Object, typeof (_d = typeof express_1.Response !== "undefined" && express_1.Response) === "function" ? _d : Object]),
    __metadata("design:returntype", Promise)
], DashboardController.prototype, "exportExcel", null);
exports.DashboardController = DashboardController = __decorate([
    (0, common_1.Controller)('dashboard'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.ADMIN),
    __metadata("design:paramtypes", [typeof (_a = typeof dashboard_service_1.DashboardService !== "undefined" && dashboard_service_1.DashboardService) === "function" ? _a : Object])
], DashboardController);


/***/ }),
/* 123 */
/***/ ((module) => {

"use strict";
module.exports = require("express");

/***/ }),
/* 124 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DashboardService = void 0;
const common_1 = __webpack_require__(1);
const config_1 = __webpack_require__(2);
const business_logic_1 = __webpack_require__(16);
const dayjs_1 = __importDefault(__webpack_require__(23));
const mongoose_1 = __webpack_require__(62);
const dashboard_repository_1 = __webpack_require__(125);
const ExcelJS = __importStar(__webpack_require__(126));
let DashboardService = class DashboardService {
    constructor(dashboardRepository, configService) {
        this.dashboardRepository = dashboardRepository;
        this.configService = configService;
    }
    async getAdminStats() {
        return this.dashboardRepository.getAdminQuickStats();
    }
    async getFinancialReport(query) {
        const baseFilter = {};
        let startDate;
        let endDate;
        if (query.startDate && query.endDate) {
            startDate = (0, dayjs_1.default)(query.startDate).startOf('day').toDate();
            endDate = (0, dayjs_1.default)(query.endDate).endOf('day').toDate();
            baseFilter.createdAt = { $gte: startDate, $lte: endDate };
        }
        else if (query.period && String(query.period) !== 'all') {
            startDate = (0, business_logic_1.calculateDateRange)(query.period);
            endDate = new Date();
            baseFilter.createdAt = { $gte: startDate, $lte: endDate };
        }
        if (query.companyId && mongoose_1.Types.ObjectId.isValid(query.companyId)) {
            baseFilter.companyId = new mongoose_1.Types.ObjectId(query.companyId);
        }
        const reportData = await this.dashboardRepository.getFinancialReportData(baseFilter);
        const confirmed = reportData.statsByStatus[0];
        const commissionRate = this.configService.get('COMMISSION_RATE', business_logic_1.FINANCE_CONFIG.PLATFORM_COMMISSION_RATE);
        let finalChartData = reportData.revenueChart;
        if (startDate && endDate) {
            finalChartData = (0, business_logic_1.fillMissingChartDates)(reportData.revenueChart, startDate, endDate);
        }
        const recentDocs = await this.dashboardRepository.findRecentTransactions(baseFilter);
        const formattedTransactions = recentDocs.flatMap((doc) => {
            const companyName = doc.companyId?.name || 'Unknown';
            const dateStr = doc.createdAt ? new Date(doc.createdAt).toISOString() : new Date().toISOString();
            const statusStr = String(doc.status || '').toUpperCase();
            const res = [];
            if (statusStr === 'CONFIRMED' || statusStr === 'PAID') {
                res.push({ id: doc._id.toString(), date: dateStr, companyName, description: `Vé #${doc.ticketCode}`, type: 'booking', amount: Number(doc.totalAmount) });
                res.push({ id: doc._id.toString() + '-comm', date: dateStr, companyName: 'Platform', description: 'Phí hệ thống (10%)', type: 'commission', amount: -(Number(doc.totalAmount) * commissionRate) });
            }
            return res;
        });
        return {
            overview: {
                totalRevenue: await this.dashboardRepository.getTotalRevenueAllTime(),
                periodRevenue: confirmed.amount,
                totalBookings: confirmed.count,
                averageOrderValue: confirmed.count ? confirmed.amount / confirmed.count : 0,
                commission: confirmed.amount * commissionRate,
                refunds: 0,
            },
            revenueChartData: finalChartData,
            topCompanies: reportData.topCompanies,
            recentTransactions: formattedTransactions,
        };
    }
    async exportRevenueToExcel(query) {
        const data = await this.getFinancialReport(query);
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Báo cáo doanh thu');
        worksheet.columns = [
            { header: 'STT', key: 'stt', width: 8 },
            { header: 'Tên Nhà Xe', key: 'name', width: 35 },
            { header: 'Số Vé', key: 'bookings', width: 12 },
            { header: 'Doanh Thu Gộp', key: 'gross', width: 20 },
            { header: 'Hoa Hồng (10%)', key: 'comm', width: 20 },
            { header: 'Thực Nhận', key: 'net', width: 20 },
        ];
        worksheet.getRow(1).font = { bold: true };
        data.topCompanies.forEach((item, index) => {
            worksheet.addRow({
                stt: index + 1,
                name: item.name,
                bookings: item.bookings,
                gross: item.revenue,
                comm: item.revenue * 0.1,
                net: item.revenue * 0.9,
            });
        });
        worksheet.getColumn('gross').numFmt = '#,##0"₫"';
        worksheet.getColumn('comm').numFmt = '#,##0"₫"';
        worksheet.getColumn('net').numFmt = '#,##0"₫"';
        const buffer = await workbook.xlsx.writeBuffer();
        return Buffer.from(buffer);
    }
};
exports.DashboardService = DashboardService;
exports.DashboardService = DashboardService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof dashboard_repository_1.DashboardRepository !== "undefined" && dashboard_repository_1.DashboardRepository) === "function" ? _a : Object, typeof (_b = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _b : Object])
], DashboardService);


/***/ }),
/* 125 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var DashboardRepository_1;
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DashboardRepository = void 0;
const common_1 = __webpack_require__(1);
const mongoose_1 = __webpack_require__(6);
const shared_types_1 = __webpack_require__(32);
const mongoose_2 = __webpack_require__(62);
const booking_schema_1 = __webpack_require__(79);
const company_schema_1 = __webpack_require__(80);
const trip_schema_1 = __webpack_require__(81);
const user_schema_1 = __webpack_require__(82);
let DashboardRepository = DashboardRepository_1 = class DashboardRepository {
    constructor(companyModel, userModel, bookingModel, tripModel) {
        this.companyModel = companyModel;
        this.userModel = userModel;
        this.bookingModel = bookingModel;
        this.tripModel = tripModel;
        this.logger = new common_1.Logger(DashboardRepository_1.name);
    }
    async getAdminQuickStats() {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const allConfirmed = await this.bookingModel
            .find({
            status: { $regex: /^confirmed$/i },
        })
            .lean()
            .exec();
        let totalRevenue = 0;
        let todayBookings = 0;
        allConfirmed.forEach((b) => {
            totalRevenue += Number(b.totalAmount || 0);
            if (b.createdAt && new Date(b.createdAt) >= today) {
                todayBookings++;
            }
        });
        const [totalCompanies, totalUsers, activeTrips, newCompaniesToday] = await Promise.all([
            this.companyModel.countDocuments(),
            this.userModel.countDocuments({ roles: shared_types_1.UserRole.USER }),
            this.tripModel.countDocuments({
                status: { $in: [shared_types_1.TripStatus.SCHEDULED, shared_types_1.TripStatus.DEPARTED] },
            }),
            this.companyModel.countDocuments({
                createdAt: { $gte: today },
                status: shared_types_1.CompanyStatus.ACTIVE,
            }),
        ]);
        return {
            totalCompanies,
            totalUsers,
            totalBookings: allConfirmed.length,
            totalRevenue,
            activeTrips,
            newCompaniesToday,
            todayBookings,
        };
    }
    async getTotalRevenueAllTime() {
        const res = await this.bookingModel
            .find({
            status: { $regex: /^confirmed$/i },
        })
            .lean()
            .exec();
        return res.reduce((sum, b) => sum + Number(b.totalAmount || 0), 0);
    }
    async getFinancialReportData(matchFilter) {
        const allCompanies = await this.companyModel.find().lean().exec();
        const companyMap = new Map();
        allCompanies.forEach((c) => {
            const idStr = c._id.toString();
            companyMap.set(idStr, { name: c.name, code: c.code });
        });
        const bookings = await this.bookingModel.find(matchFilter).lean().exec();
        this.logger.log(`[FINANCE] Found ${bookings.length} bookings for filter: ${JSON.stringify(matchFilter)}`);
        let confirmedAmount = 0;
        let confirmedCount = 0;
        let cancelledAmount = 0;
        let cancelledCount = 0;
        const chartMap = new Map();
        const topCmpMap = new Map();
        bookings.forEach((b) => {
            const status = String(b.status || '').toUpperCase();
            const amount = Number(b.totalAmount || 0);
            const rawCmpId = b.companyId || b.companyID;
            const cmpIdStr = rawCmpId ? rawCmpId.toString() : 'unknown';
            if (status === 'CONFIRMED') {
                confirmedAmount += amount;
                confirmedCount++;
                const dateObj = b.createdAt ? new Date(b.createdAt) : null;
                if (dateObj && !isNaN(dateObj.getTime())) {
                    const dateStr = dateObj.toISOString().split('T')[0];
                    const currentDay = chartMap.get(dateStr) || {
                        revenue: 0,
                        bookings: 0,
                    };
                    currentDay.revenue += amount;
                    currentDay.bookings += 1;
                    chartMap.set(dateStr, currentDay);
                }
                const cmpInfo = companyMap.get(cmpIdStr) || {
                    name: 'Nhà xe #' + cmpIdStr.slice(-4),
                    code: 'N/A',
                };
                const currentCmpStats = topCmpMap.get(cmpIdStr) || {
                    name: cmpInfo.name,
                    companyCode: cmpInfo.code,
                    revenue: 0,
                    bookings: 0,
                };
                currentCmpStats.revenue += amount;
                currentCmpStats.bookings += 1;
                topCmpMap.set(cmpIdStr, currentCmpStats);
            }
            else if (status === 'CANCELLED') {
                cancelledAmount += amount;
                cancelledCount++;
            }
        });
        const revenueChart = Array.from(chartMap.entries())
            .map(([date, val]) => ({
            date,
            revenue: val.revenue,
            bookings: val.bookings,
        }))
            .sort((a, b) => a.date.localeCompare(b.date));
        const topCompanies = Array.from(topCmpMap.entries())
            .map(([id, val]) => ({
            companyId: id,
            name: val.name,
            companyCode: val.companyCode,
            revenue: val.revenue,
            bookings: val.bookings,
        }))
            .sort((a, b) => b.revenue - a.revenue)
            .slice(0, 10);
        return {
            statsByStatus: [
                { _id: 'CONFIRMED', amount: confirmedAmount, count: confirmedCount },
                { _id: 'CANCELLED', amount: cancelledAmount, count: cancelledCount },
            ],
            revenueChart,
            topCompanies,
        };
    }
    async findRecentTransactions(matchFilter, limit = 20) {
        const allCompanies = await this.companyModel.find().lean().exec();
        const companyMap = new Map();
        allCompanies.forEach((c) => companyMap.set(c._id.toString(), c.name));
        const docs = await this.bookingModel
            .find(matchFilter)
            .sort({ createdAt: -1 })
            .limit(limit)
            .lean()
            .exec();
        return docs.map((d) => {
            const rawCmpId = d.companyId || d.companyID;
            const cmpIdStr = rawCmpId ? rawCmpId.toString() : 'unknown';
            return {
                ...d,
                companyId: {
                    name: companyMap.get(cmpIdStr) || 'Nhà xe không xác định',
                },
            };
        });
    }
};
exports.DashboardRepository = DashboardRepository;
exports.DashboardRepository = DashboardRepository = DashboardRepository_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(company_schema_1.CompanyDefinition.name)),
    __param(1, (0, mongoose_1.InjectModel)(user_schema_1.UserDefinition.name)),
    __param(2, (0, mongoose_1.InjectModel)(booking_schema_1.BookingDefinition.name)),
    __param(3, (0, mongoose_1.InjectModel)(trip_schema_1.TripDefinition.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object, typeof (_b = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _b : Object, typeof (_c = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _c : Object, typeof (_d = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _d : Object])
], DashboardRepository);


/***/ }),
/* 126 */
/***/ ((module) => {

"use strict";
module.exports = require("exceljs");

/***/ }),
/* 127 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DriversModule = void 0;
const common_1 = __webpack_require__(1);
const mongoose_1 = __webpack_require__(6);
const drivers_controller_1 = __webpack_require__(128);
const drivers_service_1 = __webpack_require__(129);
const bookings_module_1 = __webpack_require__(43);
const users_module_1 = __webpack_require__(42);
const driver_profile_schema_1 = __webpack_require__(130);
let DriversModule = class DriversModule {
};
exports.DriversModule = DriversModule;
exports.DriversModule = DriversModule = __decorate([
    (0, common_1.Module)({
        imports: [
            bookings_module_1.BookingsModule,
            users_module_1.UsersModule,
            mongoose_1.MongooseModule.forFeature([
                { name: driver_profile_schema_1.DriverProfileDefinition.name, schema: driver_profile_schema_1.DriverProfileSchema },
            ]),
        ],
        controllers: [drivers_controller_1.DriversController],
        providers: [drivers_service_1.DriversService],
    })
], DriversModule);


/***/ }),
/* 128 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DriversController = void 0;
const common_1 = __webpack_require__(1);
const sharedTypes = __importStar(__webpack_require__(32));
const jwt_auth_guard_1 = __webpack_require__(63);
const roles_guard_1 = __webpack_require__(65);
const current_user_decorator_1 = __webpack_require__(88);
const roles_decorator_1 = __webpack_require__(66);
const drivers_service_1 = __webpack_require__(129);
const zod_validation_pipe_1 = __webpack_require__(67);
const validation_1 = __webpack_require__(47);
let DriversController = class DriversController {
    constructor(drivers) {
        this.drivers = drivers;
    }
    register(user, body) {
        return this.drivers.registerDriver(user, body);
    }
    me(user) {
        return this.drivers.getMyDriverProfile(user);
    }
    validate(body, user) {
        return this.drivers.validateTicket(body.ticketId, user);
    }
    confirm(body, user) {
        return this.drivers.confirmTicket(body.ticketId, user);
    }
    getCompanyDrivers(user) {
        if (!user.companyId)
            throw new common_1.ForbiddenException('Tài khoản chưa liên kết nhà xe.');
        return this.drivers.getCompanyDrivers(user.companyId);
    }
    createCompanyDriver(user, payload) {
        if (!user.companyId)
            throw new common_1.ForbiddenException('Tài khoản chưa liên kết nhà xe.');
        return this.drivers.createCompanyDriver(user.companyId, payload);
    }
    updateCompanyDriver(user, driverId, payload) {
        if (!user.companyId)
            throw new common_1.ForbiddenException('Tài khoản chưa liên kết nhà xe.');
        return this.drivers.updateCompanyDriver(user.companyId, driverId, payload);
    }
    deleteCompanyDriver(user, driverId) {
        if (!user.companyId)
            throw new common_1.ForbiddenException('Tài khoản chưa liên kết nhà xe.');
        return this.drivers.deleteCompanyDriver(user.companyId, driverId);
    }
};
exports.DriversController = DriversController;
__decorate([
    (0, common_1.Post)('register'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _b : Object, Object]),
    __metadata("design:returntype", void 0)
], DriversController.prototype, "register", null);
__decorate([
    (0, common_1.Get)('me'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_c = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _c : Object]),
    __metadata("design:returntype", void 0)
], DriversController.prototype, "me", null);
__decorate([
    (0, common_1.Post)('validate'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.DRIVER ?? 'driver', sharedTypes.UserRole.COMPANY_ADMIN, sharedTypes.UserRole.ADMIN),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, typeof (_d = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _d : Object]),
    __metadata("design:returntype", void 0)
], DriversController.prototype, "validate", null);
__decorate([
    (0, common_1.Post)('confirm-ticket'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.DRIVER ?? 'driver', sharedTypes.UserRole.COMPANY_ADMIN, sharedTypes.UserRole.ADMIN),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, typeof (_e = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _e : Object]),
    __metadata("design:returntype", void 0)
], DriversController.prototype, "confirm", null);
__decorate([
    (0, common_1.Get)('company'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.COMPANY_ADMIN, sharedTypes.UserRole.ADMIN),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_f = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _f : Object]),
    __metadata("design:returntype", void 0)
], DriversController.prototype, "getCompanyDrivers", null);
__decorate([
    (0, common_1.Post)('company'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.COMPANY_ADMIN, sharedTypes.UserRole.ADMIN),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.CreateDriverSchema)),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_g = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _g : Object, typeof (_h = typeof sharedTypes !== "undefined" && sharedTypes.CreateDriverPayload) === "function" ? _h : Object]),
    __metadata("design:returntype", void 0)
], DriversController.prototype, "createCompanyDriver", null);
__decorate([
    (0, common_1.Patch)('company/:id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.COMPANY_ADMIN, sharedTypes.UserRole.ADMIN),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.UpdateDriverSchema)),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_j = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _j : Object, String, typeof (_k = typeof sharedTypes !== "undefined" && sharedTypes.UpdateDriverPayload) === "function" ? _k : Object]),
    __metadata("design:returntype", void 0)
], DriversController.prototype, "updateCompanyDriver", null);
__decorate([
    (0, common_1.Delete)('company/:id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.COMPANY_ADMIN, sharedTypes.UserRole.ADMIN),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_l = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _l : Object, String]),
    __metadata("design:returntype", void 0)
], DriversController.prototype, "deleteCompanyDriver", null);
exports.DriversController = DriversController = __decorate([
    (0, common_1.Controller)('drivers'),
    __metadata("design:paramtypes", [typeof (_a = typeof drivers_service_1.DriversService !== "undefined" && drivers_service_1.DriversService) === "function" ? _a : Object])
], DriversController);


/***/ }),
/* 129 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DriversService = void 0;
const common_1 = __webpack_require__(1);
const mongoose_1 = __webpack_require__(6);
const business_logic_1 = __webpack_require__(16);
const sharedTypes = __importStar(__webpack_require__(32));
const mongoose_2 = __webpack_require__(62);
const bookings_repository_1 = __webpack_require__(78);
const bookings_service_1 = __webpack_require__(101);
const users_repository_1 = __webpack_require__(83);
const driver_profile_schema_1 = __webpack_require__(130);
let DriversService = class DriversService {
    constructor(bookingsRepo, bookingsService, usersRepository, driverProfileModel) {
        this.bookingsRepo = bookingsRepo;
        this.bookingsService = bookingsService;
        this.usersRepository = usersRepository;
        this.driverProfileModel = driverProfileModel;
    }
    toIdString(v) {
        if (!v)
            return undefined;
        if (typeof v === 'string')
            return v;
        if (v instanceof mongoose_2.Types.ObjectId)
            return v.toString();
        if (v?._id)
            return this.toIdString(v._id);
        if (typeof v?.toString === 'function')
            return v.toString();
        return undefined;
    }
    async registerDriver(user, payload) {
        const userId = user.id;
        if (!userId)
            throw new common_1.BadRequestException('Missing user id');
        if (!payload?.licenseNumber || !payload?.idCardNumber) {
            throw new common_1.BadRequestException('licenseNumber and idCardNumber are required');
        }
        const existed = await this.driverProfileModel.findOne({
            userId: new mongoose_2.Types.ObjectId(userId),
        });
        if (existed) {
            existed.licenseNumber = payload.licenseNumber;
            existed.idCardNumber = payload.idCardNumber;
            existed.experienceYears =
                payload.experienceYears ?? existed.experienceYears;
            existed.status = driver_profile_schema_1.DriverProfileStatus.APPROVED;
            await existed.save();
        }
        else {
            await this.driverProfileModel.create({
                userId: new mongoose_2.Types.ObjectId(userId),
                licenseNumber: payload.licenseNumber,
                idCardNumber: payload.idCardNumber,
                experienceYears: payload.experienceYears ?? 0,
                status: driver_profile_schema_1.DriverProfileStatus.APPROVED,
            });
        }
        const doc = await this.usersRepository.findById(userId);
        if (doc) {
            const roles = doc.roles ?? [];
            const driverRole = sharedTypes.UserRole.DRIVER ?? 'driver';
            if (!roles.includes(driverRole))
                roles.push(driverRole);
            doc.roles = roles;
            await this.usersRepository.save(doc);
        }
        return { ok: true, message: 'Đăng ký tài xế thành công.' };
    }
    async getMyDriverProfile(user) {
        const userId = user.id;
        const profile = await this.driverProfileModel
            .findOne({ userId: new mongoose_2.Types.ObjectId(userId) })
            .lean();
        return { ok: true, data: profile };
    }
    async validateTicket(ticketId, driver) {
        if (!ticketId)
            throw new common_1.BadRequestException('ticketId is required');
        const booking = await this.bookingsRepo.findByCodeOrId(ticketId);
        if (!booking)
            throw new common_1.NotFoundException('Ticket not found');
        const driverCompanyId = this.toIdString(driver?.companyId);
        const bookingCompanyId = this.toIdString(booking?.companyId);
        if (driverCompanyId &&
            bookingCompanyId &&
            driverCompanyId !== bookingCompanyId) {
            throw new common_1.ForbiddenException('Bạn không có quyền quét vé của nhà xe khác.');
        }
        const status = String(booking?.status || '').toUpperCase();
        const payStatus = String(booking?.paymentStatus || '').toUpperCase();
        if (status !== 'CONFIRMED' || payStatus !== 'PAID') {
            return {
                ok: false,
                message: 'Vé chưa thanh toán hoặc chưa được xác nhận.',
            };
        }
        if (booking.checkedInAt) {
            return {
                ok: false,
                message: 'Vé đã được sử dụng (đã check-in).',
            };
        }
        const seat = booking.passengers?.[0]?.seatNumber;
        const passengerName = booking.passengers?.[0]?.name || booking.contactName;
        return {
            ok: true,
            ticket: {
                id: booking._id.toString(),
                bookingId: booking._id.toString(),
                tripId: booking.tripId?.toString?.() ?? String(booking.tripId),
                passengerName,
                seat,
                status: booking.status,
                extras: {
                    ticketCode: booking.ticketCode,
                    paymentStatus: booking.paymentStatus,
                },
            },
        };
    }
    async confirmTicket(ticketId, driver) {
        if (!ticketId)
            throw new common_1.BadRequestException('ticketId is required');
        const booking = await this.bookingsRepo.findByCodeOrId(ticketId);
        if (!booking)
            throw new common_1.NotFoundException('Ticket not found');
        const driverCompanyId = this.toIdString(driver?.companyId);
        const bookingCompanyId = this.toIdString(booking?.companyId);
        if (driverCompanyId &&
            bookingCompanyId &&
            driverCompanyId !== bookingCompanyId) {
            throw new common_1.ForbiddenException('Bạn không có quyền xác nhận vé của nhà xe khác.');
        }
        const status = String(booking?.status || '').toUpperCase();
        const payStatus = String(booking?.paymentStatus || '').toUpperCase();
        if (status !== 'CONFIRMED' || payStatus !== 'PAID') {
            throw new common_1.BadRequestException('Vé chưa thanh toán hoặc chưa được xác nhận.');
        }
        if (booking.checkedInAt) {
            return { ok: false, message: 'Vé đã được sử dụng trước đó.' };
        }
        booking.checkedInAt = new Date();
        if (driver?.id) {
            booking.checkedInBy = driver.name || driver.id;
            booking.checkedInByDriverId = new mongoose_2.Types.ObjectId(driver.id);
        }
        await this.bookingsRepo.save(booking);
        return { ok: true, message: 'Confirmed' };
    }
    async getCompanyDrivers(companyId) {
        const users = await this.usersRepository.findMany({
            companyId: new mongoose_2.Types.ObjectId(companyId),
            roles: { $in: [sharedTypes.UserRole.DRIVER ?? 'driver'] },
        });
        const userIds = users.map((u) => u._id);
        const profiles = await this.driverProfileModel
            .find({ userId: { $in: userIds } })
            .exec();
        return users.map((user) => {
            const profile = profiles.find((p) => p.userId.toString() === user._id.toString());
            return {
                id: user._id.toString(),
                userId: user._id.toString(),
                name: user.name,
                phone: user.phone,
                licenseNumber: profile?.licenseNumber || 'N/A',
                idCardNumber: profile?.idCardNumber || 'N/A',
                experienceYears: profile?.experienceYears || 0,
                status: user.isBanned ? 'inactive' : 'active',
                tripCount: 0,
                createdAt: user.createdAt,
            };
        });
    }
    async createCompanyDriver(companyId, payload) {
        const existingUser = await this.usersRepository.findOneByPhoneWithPassword(payload.phone);
        if (existingUser) {
            throw new common_1.ConflictException('Số điện thoại này đã được sử dụng trong hệ thống.');
        }
        const randomPassword = Math.random().toString(36).slice(-8);
        const hashedPassword = await (0, business_logic_1.hashPassword)(randomPassword);
        const newUser = await this.usersRepository.create({
            name: payload.name,
            phone: payload.phone,
            email: `driver_${Date.now()}@obtp.local`,
            passwordHash: hashedPassword,
            roles: [sharedTypes.UserRole.DRIVER ?? 'driver'],
            companyId: new mongoose_2.Types.ObjectId(companyId),
            isEmailVerified: true,
        });
        await this.driverProfileModel.create({
            userId: newUser._id,
            licenseNumber: payload.licenseNumber,
            idCardNumber: payload.idCardNumber,
            experienceYears: payload.experienceYears || 0,
            status: driver_profile_schema_1.DriverProfileStatus.APPROVED,
        });
        return this.getDriverDetail(newUser._id.toString());
    }
    async updateCompanyDriver(companyId, driverId, payload) {
        const user = await this.usersRepository.findById(driverId);
        if (!user || user.companyId?.toString() !== companyId) {
            throw new common_1.NotFoundException('Không tìm thấy tài xế.');
        }
        if (payload.name)
            user.name = payload.name;
        if (payload.phone)
            user.phone = payload.phone;
        if (payload.status)
            user.isBanned = payload.status === 'inactive';
        await this.usersRepository.save(user);
        const profile = await this.driverProfileModel.findOne({
            userId: new mongoose_2.Types.ObjectId(driverId),
        });
        if (profile) {
            if (payload.licenseNumber)
                profile.licenseNumber = payload.licenseNumber;
            if (payload.idCardNumber)
                profile.idCardNumber = payload.idCardNumber;
            if (payload.experienceYears !== undefined)
                profile.experienceYears = payload.experienceYears;
            await profile.save();
        }
        return this.getDriverDetail(driverId);
    }
    async deleteCompanyDriver(companyId, driverId) {
        const user = await this.usersRepository.findById(driverId);
        if (!user || user.companyId?.toString() !== companyId) {
            throw new common_1.NotFoundException('Không tìm thấy tài xế.');
        }
        user.isBanned = true;
        await this.usersRepository.save(user);
        return { message: 'Đã vô hiệu hóa tài xế thành công.' };
    }
    async getDriverDetail(driverId) {
        const user = await this.usersRepository.findById(driverId);
        const profile = await this.driverProfileModel.findOne({
            userId: new mongoose_2.Types.ObjectId(driverId),
        });
        return {
            id: user._id.toString(),
            name: user.name,
            phone: user.phone,
            licenseNumber: profile?.licenseNumber || '',
            idCardNumber: profile?.idCardNumber || '',
            experienceYears: profile?.experienceYears || 0,
            status: user.isBanned ? 'inactive' : 'active',
            tripCount: 0,
            createdAt: user.createdAt,
        };
    }
};
exports.DriversService = DriversService;
exports.DriversService = DriversService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, mongoose_1.InjectModel)(driver_profile_schema_1.DriverProfileDefinition.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof bookings_repository_1.BookingsRepository !== "undefined" && bookings_repository_1.BookingsRepository) === "function" ? _a : Object, typeof (_b = typeof bookings_service_1.BookingsService !== "undefined" && bookings_service_1.BookingsService) === "function" ? _b : Object, typeof (_c = typeof users_repository_1.UsersRepository !== "undefined" && users_repository_1.UsersRepository) === "function" ? _c : Object, typeof (_d = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _d : Object])
], DriversService);


/***/ }),
/* 130 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.DriverProfileSchema = exports.DriverProfileDefinition = exports.DriverProfileStatus = void 0;
const mongoose_1 = __webpack_require__(6);
const mongoose_2 = __webpack_require__(62);
var DriverProfileStatus;
(function (DriverProfileStatus) {
    DriverProfileStatus["PENDING"] = "pending";
    DriverProfileStatus["APPROVED"] = "approved";
    DriverProfileStatus["REJECTED"] = "rejected";
})(DriverProfileStatus || (exports.DriverProfileStatus = DriverProfileStatus = {}));
let DriverProfileDefinition = class DriverProfileDefinition {
};
exports.DriverProfileDefinition = DriverProfileDefinition;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'UserDefinition', required: true, unique: true, index: true }),
    __metadata("design:type", typeof (_a = typeof mongoose_2.Types !== "undefined" && mongoose_2.Types.ObjectId) === "function" ? _a : Object)
], DriverProfileDefinition.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: true, trim: true }),
    __metadata("design:type", String)
], DriverProfileDefinition.prototype, "licenseNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: true, trim: true }),
    __metadata("design:type", String)
], DriverProfileDefinition.prototype, "idCardNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, default: 0 }),
    __metadata("design:type", Number)
], DriverProfileDefinition.prototype, "experienceYears", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, enum: Object.values(DriverProfileStatus), default: DriverProfileStatus.APPROVED, index: true }),
    __metadata("design:type", String)
], DriverProfileDefinition.prototype, "status", void 0);
exports.DriverProfileDefinition = DriverProfileDefinition = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'driver_profiles' })
], DriverProfileDefinition);
exports.DriverProfileSchema = mongoose_1.SchemaFactory.createForClass(DriverProfileDefinition);


/***/ }),
/* 131 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.HealthModule = void 0;
const axios_1 = __webpack_require__(94);
const common_1 = __webpack_require__(1);
const terminus_1 = __webpack_require__(132);
const health_controller_1 = __webpack_require__(133);
let HealthModule = class HealthModule {
};
exports.HealthModule = HealthModule;
exports.HealthModule = HealthModule = __decorate([
    (0, common_1.Module)({
        imports: [terminus_1.TerminusModule, axios_1.HttpModule],
        controllers: [health_controller_1.HealthController],
    })
], HealthModule);


/***/ }),
/* 132 */
/***/ ((module) => {

"use strict";
module.exports = require("@nestjs/terminus");

/***/ }),
/* 133 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.HealthController = void 0;
const common_1 = __webpack_require__(1);
const terminus_1 = __webpack_require__(132);
let HealthController = class HealthController {
    constructor(health, db, http, memory) {
        this.health = health;
        this.db = db;
        this.http = http;
        this.memory = memory;
    }
    check() {
        return this.health.check([
            () => this.db.pingCheck('database', { timeout: 3000 }),
            () => this.memory.checkHeap('memory_heap', 300 * 1024 * 1024),
            () => this.http.pingCheck('internet_connectivity', 'https://google.com', {
                timeout: 5000,
            }),
        ]);
    }
};
exports.HealthController = HealthController;
__decorate([
    (0, common_1.Get)(),
    (0, terminus_1.HealthCheck)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], HealthController.prototype, "check", null);
exports.HealthController = HealthController = __decorate([
    (0, common_1.Controller)('health'),
    __metadata("design:paramtypes", [typeof (_a = typeof terminus_1.HealthCheckService !== "undefined" && terminus_1.HealthCheckService) === "function" ? _a : Object, typeof (_b = typeof terminus_1.MongooseHealthIndicator !== "undefined" && terminus_1.MongooseHealthIndicator) === "function" ? _b : Object, typeof (_c = typeof terminus_1.HttpHealthIndicator !== "undefined" && terminus_1.HttpHealthIndicator) === "function" ? _c : Object, typeof (_d = typeof terminus_1.MemoryHealthIndicator !== "undefined" && terminus_1.MemoryHealthIndicator) === "function" ? _d : Object])
], HealthController);


/***/ }),
/* 134 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.MapsModule = void 0;
const axios_1 = __webpack_require__(94);
const common_1 = __webpack_require__(1);
const config_1 = __webpack_require__(2);
const maps_controller_1 = __webpack_require__(135);
const maps_service_1 = __webpack_require__(93);
let MapsModule = class MapsModule {
};
exports.MapsModule = MapsModule;
exports.MapsModule = MapsModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        imports: [axios_1.HttpModule, config_1.ConfigModule],
        controllers: [maps_controller_1.MapsController],
        providers: [maps_service_1.MapsService],
        exports: [maps_service_1.MapsService],
    })
], MapsModule);


/***/ }),
/* 135 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.MapsController = void 0;
const common_1 = __webpack_require__(1);
const sharedTypes = __importStar(__webpack_require__(32));
const validation_1 = __webpack_require__(47);
const jwt_auth_guard_1 = __webpack_require__(63);
const roles_guard_1 = __webpack_require__(65);
const roles_decorator_1 = __webpack_require__(66);
const zod_validation_pipe_1 = __webpack_require__(67);
const maps_service_1 = __webpack_require__(93);
let MapsController = class MapsController {
    constructor(mapsService) {
        this.mapsService = mapsService;
    }
    async calculateRoute(payload) {
        return this.mapsService.getRouteInfo(payload.waypoints);
    }
};
exports.MapsController = MapsController;
__decorate([
    (0, common_1.Post)('calculate-route'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.ADMIN, sharedTypes.UserRole.COMPANY_ADMIN),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.CalculateRouteSchema)),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof sharedTypes !== "undefined" && sharedTypes.CalculateRoutePayload) === "function" ? _b : Object]),
    __metadata("design:returntype", Promise)
], MapsController.prototype, "calculateRoute", null);
exports.MapsController = MapsController = __decorate([
    (0, common_1.Controller)('maps'),
    __metadata("design:paramtypes", [typeof (_a = typeof maps_service_1.MapsService !== "undefined" && maps_service_1.MapsService) === "function" ? _a : Object])
], MapsController);


/***/ }),
/* 136 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.NotificationsModule = void 0;
const common_1 = __webpack_require__(1);
const mail_module_1 = __webpack_require__(72);
const notification_listener_1 = __webpack_require__(137);
const notifications_service_1 = __webpack_require__(138);
let NotificationsModule = class NotificationsModule {
};
exports.NotificationsModule = NotificationsModule;
exports.NotificationsModule = NotificationsModule = __decorate([
    (0, common_1.Module)({
        imports: [mail_module_1.MailModule],
        providers: [notifications_service_1.NotificationsService, notification_listener_1.NotificationListener],
        exports: [notifications_service_1.NotificationsService],
    })
], NotificationsModule);


/***/ }),
/* 137 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var NotificationListener_1;
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.NotificationListener = void 0;
const common_1 = __webpack_require__(1);
const event_emitter_1 = __webpack_require__(5);
const sharedTypes = __importStar(__webpack_require__(32));
const notifications_service_1 = __webpack_require__(138);
let NotificationListener = NotificationListener_1 = class NotificationListener {
    constructor(notificationsService) {
        this.notificationsService = notificationsService;
        this.logger = new common_1.Logger(NotificationListener_1.name);
    }
    async handleUserRegisteredEvent(payload) {
        this.logger.log(`>> EVENT: user.registered | Email: ${payload.email}`);
        await this.notificationsService.handleUserRegistered(payload);
    }
    async handleUserResendVerificationEvent(payload) {
        this.logger.log(`>> EVENT: user.resend_verification | Email: ${payload.email}`);
        await this.notificationsService.handleUserRegistered(payload);
    }
    async handleUserForgotPasswordEvent(payload) {
        this.logger.log(`>> EVENT: user.forgot_password | Email: ${payload.email}`);
        await this.notificationsService.handleUserForgotPassword(payload);
    }
};
exports.NotificationListener = NotificationListener;
__decorate([
    (0, event_emitter_1.OnEvent)('user.registered', { async: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof sharedTypes !== "undefined" && sharedTypes.UserEventPayload) === "function" ? _b : Object]),
    __metadata("design:returntype", Promise)
], NotificationListener.prototype, "handleUserRegisteredEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)('user.resend_verification', { async: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_c = typeof sharedTypes !== "undefined" && sharedTypes.UserEventPayload) === "function" ? _c : Object]),
    __metadata("design:returntype", Promise)
], NotificationListener.prototype, "handleUserResendVerificationEvent", null);
__decorate([
    (0, event_emitter_1.OnEvent)('user.forgot_password', { async: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_d = typeof sharedTypes !== "undefined" && sharedTypes.UserEventPayload) === "function" ? _d : Object]),
    __metadata("design:returntype", Promise)
], NotificationListener.prototype, "handleUserForgotPasswordEvent", null);
exports.NotificationListener = NotificationListener = NotificationListener_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof notifications_service_1.NotificationsService !== "undefined" && notifications_service_1.NotificationsService) === "function" ? _a : Object])
], NotificationListener);


/***/ }),
/* 138 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var NotificationsService_1;
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.NotificationsService = void 0;
const common_1 = __webpack_require__(1);
const mail_service_1 = __webpack_require__(73);
let NotificationsService = NotificationsService_1 = class NotificationsService {
    constructor(mailService) {
        this.mailService = mailService;
        this.logger = new common_1.Logger(NotificationsService_1.name);
    }
    async handleUserRegistered(payload) {
        try {
            await this.mailService.sendVerificationEmail({
                email: payload.email,
                name: payload.name,
                token: payload.token,
            });
            this.logger.log(`[Notification] Sent verification email to ${payload.email}`);
        }
        catch (error) {
            this.logger.error(`Failed to send verification email to ${payload.email}`, error instanceof Error ? error.stack : undefined);
        }
    }
    async handleUserForgotPassword(payload) {
        try {
            await this.mailService.sendPasswordResetEmail({
                email: payload.email,
                name: payload.name,
                token: payload.token,
            });
            this.logger.log(`[Notification] Sent password reset email to ${payload.email}`);
        }
        catch (error) {
            this.logger.error(`Failed to send password reset email to ${payload.email}`, error instanceof Error ? error.stack : undefined);
        }
    }
};
exports.NotificationsService = NotificationsService;
exports.NotificationsService = NotificationsService = NotificationsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof mail_service_1.MailService !== "undefined" && mail_service_1.MailService) === "function" ? _a : Object])
], NotificationsService);


/***/ }),
/* 139 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PaymentsModule = void 0;
const common_1 = __webpack_require__(1);
const config_1 = __webpack_require__(2);
const mongoose_1 = __webpack_require__(6);
const bookings_module_1 = __webpack_require__(43);
const payments_controller_1 = __webpack_require__(140);
const payments_repository_1 = __webpack_require__(142);
const payments_service_1 = __webpack_require__(141);
const payment_transaction_schema_1 = __webpack_require__(143);
let PaymentsModule = class PaymentsModule {
};
exports.PaymentsModule = PaymentsModule;
exports.PaymentsModule = PaymentsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: payment_transaction_schema_1.PaymentTransaction.name, schema: payment_transaction_schema_1.PaymentTransactionSchema },
            ]),
            config_1.ConfigModule,
            (0, common_1.forwardRef)(() => bookings_module_1.BookingsModule),
        ],
        controllers: [payments_controller_1.PaymentsController],
        providers: [payments_service_1.PaymentsService, payments_repository_1.PaymentsRepository],
        exports: [payments_service_1.PaymentsService],
    })
], PaymentsModule);


/***/ }),
/* 140 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PaymentsController = void 0;
const common_1 = __webpack_require__(1);
const validation_1 = __webpack_require__(47);
const payments_service_1 = __webpack_require__(141);
const optional_jwt_auth_guard_1 = __webpack_require__(102);
const current_user_decorator_1 = __webpack_require__(88);
const zod_validation_pipe_1 = __webpack_require__(67);
const jwt_auth_guard_1 = __webpack_require__(63);
let PaymentsController = class PaymentsController {
    constructor(paymentsService) {
        this.paymentsService = paymentsService;
    }
    async createPaymentLink(payload, user) {
        return this.paymentsService.createPaymentLink(payload, user);
    }
    async syncPayment(body, req) {
        const user = req.user;
        return this.paymentsService.syncPaymentByBookingId(body.bookingId, user);
    }
    async devConfirm(body, req) {
        const user = req.user;
        return this.paymentsService.devConfirmPayment(body.bookingId, user);
    }
    async handleWebhook(payload) {
        await this.paymentsService.handleWebhook(payload);
        return { success: true };
    }
};
exports.PaymentsController = PaymentsController;
__decorate([
    (0, common_1.Post)('create-link'),
    (0, common_1.UseGuards)(optional_jwt_auth_guard_1.OptionalJwtAuthGuard),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.CreatePaymentLinkSchema)),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "createPaymentLink", null);
__decorate([
    (0, common_1.Post)('sync'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, typeof (_b = typeof Request !== "undefined" && Request) === "function" ? _b : Object]),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "syncPayment", null);
__decorate([
    (0, common_1.Post)('dev-confirm'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, typeof (_c = typeof Request !== "undefined" && Request) === "function" ? _c : Object]),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "devConfirm", null);
__decorate([
    (0, common_1.Post)('webhook'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.PayOSWebhookSchema)),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PaymentsController.prototype, "handleWebhook", null);
exports.PaymentsController = PaymentsController = __decorate([
    (0, common_1.Controller)('payments'),
    __metadata("design:paramtypes", [typeof (_a = typeof payments_service_1.PaymentsService !== "undefined" && payments_service_1.PaymentsService) === "function" ? _a : Object])
], PaymentsController);


/***/ }),
/* 141 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var PaymentsService_1;
var _a, _b, _c, _d;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PaymentsService = void 0;
const common_1 = __webpack_require__(1);
const config_1 = __webpack_require__(2);
const shared_types_1 = __webpack_require__(32);
const business_logic_1 = __webpack_require__(16);
const bookings_repository_1 = __webpack_require__(78);
const bookings_service_1 = __webpack_require__(101);
const payments_repository_1 = __webpack_require__(142);
let PaymentsService = PaymentsService_1 = class PaymentsService {
    constructor(configService, bookingsService, bookingsRepository, paymentsRepository) {
        this.configService = configService;
        this.bookingsService = bookingsService;
        this.bookingsRepository = bookingsRepository;
        this.paymentsRepository = paymentsRepository;
        this.logger = new common_1.Logger(PaymentsService_1.name);
        this.clientBaseUrl = this.configService.getOrThrow('CLIENT_URL');
    }
    onModuleInit() {
        const { PayOS } = __webpack_require__(144);
        this.payOS = new PayOS({
            clientId: this.configService.getOrThrow('PAYOS_CLIENT_ID'),
            apiKey: this.configService.getOrThrow('PAYOS_API_KEY'),
            checksumKey: this.configService.getOrThrow('PAYOS_CHECKSUM_KEY'),
        });
        this.logger.log('PayOS Initialized Successfully');
    }
    async createPaymentLink(payload, user) {
        const { bookingId } = payload;
        this.logger.log(`Creating payment link for booking: ${bookingId}`);
        const booking = await this.bookingsRepository.findById(bookingId);
        if (!booking)
            throw new common_1.NotFoundException('Đơn hàng không tồn tại.');
        if (booking.status !== shared_types_1.BookingStatus.HELD) {
            throw new common_1.BadRequestException('Trạng thái đơn hàng không hợp lệ (Phải là HELD).');
        }
        if (booking.userId && user) {
            if (booking.userId.toString() !== user.id) {
                throw new common_1.ForbiddenException('Không có quyền thanh toán đơn này.');
            }
        }
        const now = Date.now();
        if (!booking.heldUntil || new Date(booking.heldUntil).getTime() < now) {
            throw new common_1.BadRequestException('Đơn hàng đã hết hạn giữ chỗ.');
        }
        if (booking.paymentOrderCode) {
            try {
                const resp = await this.payOS.get(`/v2/payment-requests/${booking.paymentOrderCode}`);
                const info = resp?.data ?? resp;
                const st = String(info?.status ?? '').toUpperCase();
                if (st === 'PENDING' && info?.checkoutUrl) {
                    return {
                        checkoutUrl: info.checkoutUrl,
                        orderCode: info.orderCode ?? booking.paymentOrderCode,
                        qrCode: info.qrCode,
                    };
                }
            }
            catch {
            }
        }
        const orderCode = (0, business_logic_1.generatePaymentOrderCode)();
        const description = (0, business_logic_1.formatPaymentDescription)(orderCode);
        booking.paymentOrderCode = orderCode;
        await this.bookingsRepository.save(booking);
        const expiredAt = Math.floor(new Date(booking.heldUntil).getTime() / 1000);
        const paymentData = {
            orderCode: orderCode,
            amount: booking.totalAmount,
            description: description,
            cancelUrl: `${this.clientBaseUrl}/payment/cancel?bookingId=${bookingId}`,
            returnUrl: `${this.clientBaseUrl}/payment/success?bookingId=${bookingId}`,
            expiredAt: expiredAt,
        };
        await this.paymentsRepository.create({
            orderCode: orderCode,
            bookingId: booking._id,
            amount: booking.totalAmount,
            status: shared_types_1.PaymentStatus.PENDING,
            description: description,
        });
        try {
            const paymentLink = await this.payOS.paymentRequests.create(paymentData);
            return {
                checkoutUrl: paymentLink.checkoutUrl,
                orderCode: paymentLink.orderCode,
                qrCode: paymentLink.qrCode,
            };
        }
        catch (error) {
            this.logger.error('Failed to create PayOS link:', error);
            throw new common_1.InternalServerErrorException('Lỗi khởi tạo cổng thanh toán.');
        }
    }
    async handleWebhook(payload) {
        if (!payload || !payload.data || !payload.signature) {
            this.logger.warn('Webhook received empty data or missing signature.');
            return;
        }
        const { data, signature } = payload;
        if (!(await this.verifyWebhookSignature(payload))) {
            this.logger.error(`Webhook Signature Invalid! OrderCode: ${data.orderCode}`);
            return;
        }
        this.logger.log(`Webhook Signature OK. OrderCode: ${data.orderCode} Code: ${payload.code}`);
        if (payload.code !== shared_types_1.PayOSCode.SUCCESS) {
            await this.updateTransactionStatus(data.orderCode, shared_types_1.PaymentStatus.FAILED, data);
            return;
        }
        const transaction = await this.paymentsRepository.findByOrderCode(data.orderCode);
        let bookingIdString = '';
        if (transaction) {
            bookingIdString = transaction.bookingId.toString();
            await this.updateTransactionStatus(data.orderCode, shared_types_1.PaymentStatus.PAID, data);
        }
        else {
            this.logger.warn(`Transaction not found for OrderCode: ${data.orderCode}`);
            return;
        }
        try {
            if (bookingIdString) {
                await this.bookingsService.confirmBooking(bookingIdString, {
                    paidAmount: data.amount,
                    paymentMethod: 'PayOS',
                    transactionDateTime: data.transactionDateTime || new Date().toISOString(),
                });
            }
        }
        catch (error) {
            const errorMessage = error instanceof Error ? error.message : String(error);
            this.logger.error(`Failed to confirm booking logic via Webhook: ${errorMessage}`);
        }
    }
    async updateTransactionStatus(orderCode, status, rawData) {
        const tx = await this.paymentsRepository.findByOrderCode(orderCode);
        if (tx) {
            tx.status = status;
            tx.rawWebhookData = rawData;
            tx.transactionDateTime = rawData.transactionDateTime;
            tx.accountNumber = rawData.accountNumber;
            await this.paymentsRepository.save(tx);
        }
    }
    async verifyWebhookSignature(payload) {
        try {
            await this.payOS.webhooks.verify(payload);
            return true;
        }
        catch (e) {
            this.logger.warn(`PayOS webhook verify failed: ${e}`);
            return false;
        }
    }
    async syncPaymentByBookingId(bookingId, user) {
        const booking = await this.bookingsRepository.findById(bookingId);
        if (!booking)
            throw new common_1.NotFoundException('Đơn hàng không tồn tại.');
        if (booking.userId && user && booking.userId.toString() !== user.id) {
            throw new common_1.ForbiddenException('Không có quyền kiểm tra đơn này.');
        }
        if (!booking.paymentOrderCode) {
            return { ok: false, message: 'Đơn chưa có mã thanh toán PayOS.' };
        }
        const resp = await this.payOS.get(`/v2/payment-requests/${booking.paymentOrderCode}`);
        const info = resp?.data ?? resp;
        const payStatus = String(info?.status ?? '').toUpperCase();
        if (payStatus === 'PAID') {
            await this.bookingsService.confirmBooking(bookingId, {
                paidAmount: Number(info?.amount ?? booking.totalAmount),
                paymentMethod: 'PayOS',
                transactionDateTime: info?.transactionDateTime || new Date().toISOString(),
            });
            return { ok: true, status: 'PAID' };
        }
        if (payStatus === 'CANCELLED' || payStatus === 'EXPIRED') {
            await this.bookingsService.cancelExpiredHoldSystem(bookingId);
            return { ok: true, status: payStatus };
        }
        return { ok: true, status: payStatus || 'PENDING' };
    }
    async devConfirmPayment(bookingId, user) {
        if (this.configService.get('PAYMENT_DEV_MODE') !== 'true') {
            throw new common_1.ForbiddenException('DEV confirm đang tắt. Bật PAYMENT_DEV_MODE=true để dùng.');
        }
        const booking = await this.bookingsRepository.findById(bookingId);
        if (!booking)
            throw new common_1.NotFoundException('Đơn hàng không tồn tại.');
        if (booking.status !== shared_types_1.BookingStatus.HELD) {
            throw new common_1.BadRequestException('Chỉ DEV-confirm được đơn đang HELD.');
        }
        if (booking.userId && user && booking.userId.toString() !== user.id) {
            throw new common_1.ForbiddenException('Không có quyền confirm đơn này.');
        }
        const now = Date.now();
        if (!booking.heldUntil || new Date(booking.heldUntil).getTime() < now) {
            throw new common_1.BadRequestException('Đơn hàng đã hết hạn giữ chỗ.');
        }
        const orderCode = booking.paymentOrderCode ?? (0, business_logic_1.generatePaymentOrderCode)();
        booking.paymentOrderCode = orderCode;
        await this.bookingsRepository.save(booking);
        let tx = await this.paymentsRepository.findByOrderCode(orderCode);
        if (!tx) {
            tx = await this.paymentsRepository.create({
                orderCode,
                bookingId: booking._id,
                amount: booking.totalAmount,
                status: shared_types_1.PaymentStatus.PENDING,
                description: (0, business_logic_1.formatPaymentDescription)(orderCode),
                paymentMethod: 'DEV',
            });
        }
        tx.status = shared_types_1.PaymentStatus.PAID;
        tx.paymentMethod = 'DEV';
        tx.transactionDateTime = new Date().toISOString();
        await this.paymentsRepository.save(tx);
        const confirmed = await this.bookingsService.confirmBooking(bookingId, {
            paidAmount: booking.totalAmount,
            paymentMethod: 'DEV',
            transactionDateTime: new Date().toISOString(),
        });
        return { ok: true, status: 'PAID', ticketCode: confirmed.ticketCode };
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = PaymentsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _a : Object, typeof (_b = typeof bookings_service_1.BookingsService !== "undefined" && bookings_service_1.BookingsService) === "function" ? _b : Object, typeof (_c = typeof bookings_repository_1.BookingsRepository !== "undefined" && bookings_repository_1.BookingsRepository) === "function" ? _c : Object, typeof (_d = typeof payments_repository_1.PaymentsRepository !== "undefined" && payments_repository_1.PaymentsRepository) === "function" ? _d : Object])
], PaymentsService);


/***/ }),
/* 142 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PaymentsRepository = void 0;
const common_1 = __webpack_require__(1);
const mongoose_1 = __webpack_require__(6);
const mongoose_2 = __webpack_require__(62);
const payment_transaction_schema_1 = __webpack_require__(143);
let PaymentsRepository = class PaymentsRepository {
    constructor(transactionModel) {
        this.transactionModel = transactionModel;
    }
    async create(doc, session) {
        const newTx = new this.transactionModel(doc);
        return newTx.save({ session });
    }
    async findByOrderCode(orderCode) {
        return this.transactionModel.findOne({ orderCode }).exec();
    }
    async save(doc, session) {
        return doc.save({ session });
    }
};
exports.PaymentsRepository = PaymentsRepository;
exports.PaymentsRepository = PaymentsRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(payment_transaction_schema_1.PaymentTransaction.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object])
], PaymentsRepository);


/***/ }),
/* 143 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PaymentTransactionSchema = exports.PaymentTransaction = void 0;
const mongoose_1 = __webpack_require__(6);
const shared_types_1 = __webpack_require__(32);
const mongoose_2 = __webpack_require__(62);
let PaymentTransaction = class PaymentTransaction {
};
exports.PaymentTransaction = PaymentTransaction;
__decorate([
    (0, mongoose_1.Prop)({ type: Number, required: true, unique: true, index: true }),
    __metadata("design:type", Number)
], PaymentTransaction.prototype, "orderCode", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, required: true, index: true }),
    __metadata("design:type", typeof (_a = typeof mongoose_2.Types !== "undefined" && mongoose_2.Types.ObjectId) === "function" ? _a : Object)
], PaymentTransaction.prototype, "bookingId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, required: true }),
    __metadata("design:type", Number)
], PaymentTransaction.prototype, "amount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: true, default: shared_types_1.PaymentMethod.PAYOS }),
    __metadata("design:type", String)
], PaymentTransaction.prototype, "paymentMethod", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        enum: Object.values(shared_types_1.PaymentStatus),
        default: shared_types_1.PaymentStatus.PENDING,
        index: true,
    }),
    __metadata("design:type", typeof (_b = typeof shared_types_1.PaymentStatus !== "undefined" && shared_types_1.PaymentStatus) === "function" ? _b : Object)
], PaymentTransaction.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], PaymentTransaction.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], PaymentTransaction.prototype, "transactionDateTime", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String }),
    __metadata("design:type", String)
], PaymentTransaction.prototype, "accountNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", typeof (_c = typeof Record !== "undefined" && Record) === "function" ? _c : Object)
], PaymentTransaction.prototype, "rawWebhookData", void 0);
exports.PaymentTransaction = PaymentTransaction = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], PaymentTransaction);
exports.PaymentTransactionSchema = mongoose_1.SchemaFactory.createForClass(PaymentTransaction);


/***/ }),
/* 144 */
/***/ ((module) => {

"use strict";
module.exports = require("@payos/node");

/***/ }),
/* 145 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ReviewsModule = void 0;
const common_1 = __webpack_require__(1);
const config_1 = __webpack_require__(2);
const mongoose_1 = __webpack_require__(6);
const bookings_module_1 = __webpack_require__(43);
const trips_module_1 = __webpack_require__(44);
const reviews_controller_1 = __webpack_require__(146);
const reviews_repository_1 = __webpack_require__(148);
const reviews_service_1 = __webpack_require__(147);
const review_schema_1 = __webpack_require__(149);
let ReviewsModule = class ReviewsModule {
};
exports.ReviewsModule = ReviewsModule;
exports.ReviewsModule = ReviewsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: review_schema_1.ReviewDefinition.name, schema: review_schema_1.ReviewSchema },
            ]),
            config_1.ConfigModule,
            (0, common_1.forwardRef)(() => bookings_module_1.BookingsModule),
            (0, common_1.forwardRef)(() => trips_module_1.TripsModule),
        ],
        controllers: [reviews_controller_1.ReviewsController],
        providers: [reviews_service_1.ReviewsService, reviews_repository_1.ReviewsRepository],
        exports: [reviews_service_1.ReviewsService],
    })
], ReviewsModule);


/***/ }),
/* 146 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ReviewsController = void 0;
const common_1 = __webpack_require__(1);
const sharedTypes = __importStar(__webpack_require__(32));
const validation_1 = __webpack_require__(47);
const jwt_auth_guard_1 = __webpack_require__(63);
const roles_guard_1 = __webpack_require__(65);
const current_user_decorator_1 = __webpack_require__(88);
const roles_decorator_1 = __webpack_require__(66);
const zod_validation_pipe_1 = __webpack_require__(67);
const reviews_service_1 = __webpack_require__(147);
let ReviewsController = class ReviewsController {
    constructor(reviewsService) {
        this.reviewsService = reviewsService;
    }
    findAll(query) {
        return this.reviewsService.findAllPublic(query);
    }
    getMyReviews(user) {
        return this.reviewsService.findByUserId(user.id);
    }
    create(payload, user) {
        return this.reviewsService.create(payload, user);
    }
    createAsGuest(payload) {
        return this.reviewsService.createAsGuest(payload);
    }
    createDriverReview(payload, user) {
        return this.reviewsService.createDriverReview(payload, user);
    }
    getDriverReviews(query) {
        return this.reviewsService.getDriverReviews(query.driverId, {
            limit: query.limit,
            skip: query.skip,
        });
    }
    getMyDriverReviews(user, limit, skip) {
        return this.reviewsService.getMyDriverReviews(user, {
            limit: limit ? Number(limit) : undefined,
            skip: skip ? Number(skip) : undefined,
            includeHidden: false,
        });
    }
    updateMyReview(id, user, payload) {
        return this.reviewsService.updateReview(id, user, payload);
    }
    findAllForAdmin(query) {
        return this.reviewsService.findAllForAdmin(query);
    }
    updateVisibility(id, body) {
        return this.reviewsService.toggleVisibility(id, body.isVisible);
    }
    remove(id) {
        return this.reviewsService.remove(id);
    }
    findCompanyReviews(user, query) {
        if (user.roles.includes(sharedTypes.UserRole.COMPANY_ADMIN)) {
            query.companyId = user.companyId;
        }
        return this.reviewsService.findAllForAdmin(query);
    }
    findAllForCompany(user, query) {
        if (!user.companyId)
            throw new common_1.ForbiddenException('Tài khoản chưa liên kết nhà xe.');
        return this.reviewsService.findAllForAdmin({
            ...query,
            companyId: user.companyId,
        });
    }
};
exports.ReviewsController = ReviewsController;
__decorate([
    (0, common_1.Get)(),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.ReviewQuerySchema)),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof sharedTypes !== "undefined" && sharedTypes.ReviewQuery) === "function" ? _b : Object]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('my'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_c = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _c : Object]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "getMyReviews", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.CreateReviewSchema)),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_d = typeof sharedTypes !== "undefined" && sharedTypes.CreateReviewPayload) === "function" ? _d : Object, typeof (_e = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _e : Object]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "create", null);
__decorate([
    (0, common_1.Post)('guest'),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.CreateGuestReviewSchema)),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_f = typeof sharedTypes !== "undefined" && sharedTypes.CreateGuestReviewPayload) === "function" ? _f : Object]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "createAsGuest", null);
__decorate([
    (0, common_1.Post)('driver'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.CreateDriverReviewSchemaLocal)),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, typeof (_g = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _g : Object]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "createDriverReview", null);
__decorate([
    (0, common_1.Get)('driver'),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.DriverReviewsQuerySchemaLocal)),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "getDriverReviews", null);
__decorate([
    (0, common_1.Get)('driver/me'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.DRIVER ?? 'driver', sharedTypes.UserRole.COMPANY_ADMIN, sharedTypes.UserRole.ADMIN),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('skip')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_h = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _h : Object, String, String]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "getMyDriverReviews", null);
__decorate([
    (0, common_1.Patch)(':id/my-review'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.UpdateUserReviewSchema)),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_j = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _j : Object, typeof (_k = typeof sharedTypes !== "undefined" && sharedTypes.UpdateUserReviewPayload) === "function" ? _k : Object]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "updateMyReview", null);
__decorate([
    (0, common_1.Get)('admin/all'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.ADMIN),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_l = typeof sharedTypes !== "undefined" && sharedTypes.ReviewQuery) === "function" ? _l : Object]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "findAllForAdmin", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.ADMIN),
    (0, common_1.UsePipes)(new zod_validation_pipe_1.ZodValidationPipe(validation_1.UpdateVisibilitySchema)),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "updateVisibility", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "remove", null);
__decorate([
    (0, common_1.Get)('company'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.ADMIN, sharedTypes.UserRole.COMPANY_ADMIN),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_m = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _m : Object, typeof (_o = typeof sharedTypes !== "undefined" && sharedTypes.ReviewQuery) === "function" ? _o : Object]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "findCompanyReviews", null);
__decorate([
    (0, common_1.Get)('company'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(sharedTypes.UserRole.COMPANY_ADMIN, sharedTypes.UserRole.ADMIN),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_p = typeof sharedTypes !== "undefined" && sharedTypes.AuthUserResponse) === "function" ? _p : Object, typeof (_q = typeof sharedTypes !== "undefined" && sharedTypes.ReviewQuery) === "function" ? _q : Object]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "findAllForCompany", null);
exports.ReviewsController = ReviewsController = __decorate([
    (0, common_1.Controller)('reviews'),
    __metadata("design:paramtypes", [typeof (_a = typeof reviews_service_1.ReviewsService !== "undefined" && reviews_service_1.ReviewsService) === "function" ? _a : Object])
], ReviewsController);


/***/ }),
/* 147 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var _a, _b, _c, _d, _e;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ReviewsService = void 0;
const common_1 = __webpack_require__(1);
const config_1 = __webpack_require__(2);
const shared_types_1 = __webpack_require__(32);
const dayjs_1 = __importDefault(__webpack_require__(23));
const mongoose_1 = __webpack_require__(62);
const business_logic_1 = __webpack_require__(16);
const bookings_repository_1 = __webpack_require__(78);
const bookings_service_1 = __webpack_require__(101);
const trips_service_1 = __webpack_require__(90);
const reviews_repository_1 = __webpack_require__(148);
let ReviewsService = class ReviewsService {
    constructor(reviewsRepository, bookingsService, bookingsRepository, tripsService, configService) {
        this.reviewsRepository = reviewsRepository;
        this.bookingsService = bookingsService;
        this.bookingsRepository = bookingsRepository;
        this.tripsService = tripsService;
        this.configService = configService;
    }
    async validateAndGetResources(bookingId, tripId) {
        const booking = await this.bookingsRepository.findById(bookingId);
        if (!booking)
            throw new common_1.NotFoundException('Đơn hàng không tồn tại.');
        if (booking.tripId.toString() !== tripId) {
            throw new common_1.BadRequestException('Thông tin booking và chuyến đi không khớp.');
        }
        const exist = await this.reviewsRepository.existsByBookingIdAndType(bookingId, 'trip');
        if (exist)
            throw new common_1.ConflictException('Booking này đã được đánh giá.');
        const trip = await this.tripsService.findOne(tripId);
        if (trip.status !== shared_types_1.TripStatus.ARRIVED) {
            throw new common_1.BadRequestException('Chuyến đi chưa hoàn thành, chưa thể đánh giá.');
        }
        return { booking, trip };
    }
    async findByUserId(userId) {
        return this.reviewsRepository.findByUserId(new mongoose_1.Types.ObjectId(userId));
    }
    async create(payload, user) {
        const { booking, trip } = await this.validateAndGetResources(payload.bookingId, payload.tripId);
        if (!booking.userId || booking.userId.toString() !== user.id) {
            throw new common_1.ForbiddenException('Booking này không thuộc tài khoản của bạn.');
        }
        let companyIdToSave;
        if ((0, shared_types_1.isPopulated)(trip.companyId)) {
            companyIdToSave = new mongoose_1.Types.ObjectId(trip.companyId._id);
        }
        else {
            companyIdToSave = new mongoose_1.Types.ObjectId(trip.companyId.toString());
        }
        const review = await this.reviewsRepository.create({
            targetType: 'trip',
            userId: new mongoose_1.Types.ObjectId(user.id),
            bookingId: new mongoose_1.Types.ObjectId(payload.bookingId),
            tripId: new mongoose_1.Types.ObjectId(payload.tripId),
            companyId: companyIdToSave,
            rating: payload.rating,
            comment: payload.comment,
            isAnonymous: !!payload.isAnonymous,
            displayName: payload.isAnonymous
                ? `${user.name.charAt(0).toUpperCase()}***`
                : user.name,
        });
        booking.reviewId = review._id;
        await this.bookingsRepository.save(booking);
        return review;
    }
    async createAsGuest(payload) {
        const { booking, trip } = await this.validateAndGetResources(payload.bookingId, payload.tripId);
        if (booking.contactPhone !== payload.contactPhone) {
            throw new common_1.ForbiddenException('Số điện thoại xác thực không khớp với đơn đặt vé.');
        }
        let companyIdToSave;
        if ((0, shared_types_1.isPopulated)(trip.companyId)) {
            companyIdToSave = new mongoose_1.Types.ObjectId(trip.companyId._id);
        }
        else {
            companyIdToSave = new mongoose_1.Types.ObjectId(trip.companyId.toString());
        }
        const review = await this.reviewsRepository.create({
            targetType: 'trip',
            bookingId: new mongoose_1.Types.ObjectId(payload.bookingId),
            tripId: new mongoose_1.Types.ObjectId(payload.tripId),
            companyId: companyIdToSave,
            rating: payload.rating,
            comment: payload.comment,
            isAnonymous: !!payload.isAnonymous,
            displayName: payload.isAnonymous
                ? `${booking.contactName.charAt(0).toUpperCase()}***`
                : booking.contactName,
        });
        booking.reviewId = review._id;
        await this.bookingsRepository.save(booking);
        return review;
    }
    async createDriverReview(payload, user) {
        if (!payload?.bookingId) {
            throw new common_1.BadRequestException('bookingId is required');
        }
        const booking = await this.bookingsRepository.findById(payload.bookingId);
        if (!booking)
            throw new common_1.NotFoundException('Đơn hàng không tồn tại.');
        if (!booking.userId || booking.userId.toString() !== user.id) {
            throw new common_1.ForbiddenException('Booking này không thuộc tài khoản của bạn.');
        }
        const status = String(booking?.status || '').toUpperCase();
        const payStatus = String(booking?.paymentStatus || '').toUpperCase();
        if (status !== 'CONFIRMED' || payStatus !== 'PAID') {
            throw new common_1.BadRequestException('Booking chưa thanh toán hoặc chưa được xác nhận.');
        }
        if (!booking.checkedInAt || !booking.checkedInByDriverId) {
            throw new common_1.BadRequestException('Vé chưa được check-in, chưa thể đánh giá tài xế.');
        }
        const exist = await this.reviewsRepository.existsByBookingIdAndType(payload.bookingId, 'driver');
        if (exist)
            throw new common_1.ConflictException('Booking này đã đánh giá tài xế.');
        const tripId = booking.tripId.toString();
        const trip = await this.tripsService.findOne(tripId);
        let companyIdToSave;
        if ((0, shared_types_1.isPopulated)(trip.companyId)) {
            companyIdToSave = new mongoose_1.Types.ObjectId(trip.companyId._id);
        }
        else {
            companyIdToSave = new mongoose_1.Types.ObjectId(trip.companyId.toString());
        }
        const driverId = new mongoose_1.Types.ObjectId(booking.checkedInByDriverId);
        const review = await this.reviewsRepository.create({
            targetType: 'driver',
            driverId,
            userId: new mongoose_1.Types.ObjectId(user.id),
            bookingId: new mongoose_1.Types.ObjectId(payload.bookingId),
            tripId: new mongoose_1.Types.ObjectId(tripId),
            companyId: companyIdToSave,
            rating: payload.rating,
            comment: payload.comment,
            isAnonymous: !!payload.isAnonymous,
            displayName: payload.isAnonymous
                ? `${user.name.charAt(0).toUpperCase()}***`
                : user.name,
        });
        booking.driverReviewId = review._id;
        await this.bookingsRepository.save(booking);
        return review;
    }
    async getDriverReviews(driverId, opts) {
        if (!mongoose_1.Types.ObjectId.isValid(driverId)) {
            throw new common_1.BadRequestException('driverId is invalid');
        }
        const did = new mongoose_1.Types.ObjectId(driverId);
        const stats = await this.reviewsRepository.getDriverRatingStats(did, !!opts?.includeHidden);
        const items = await this.reviewsRepository.findDriverReviews(did, opts);
        return { ok: true, stats, items };
    }
    async getMyDriverReviews(user, opts) {
        return this.getDriverReviews(user.id, opts);
    }
    async updateReview(id, user, payload) {
        const review = await this.reviewsRepository.findById(id);
        if (!review)
            throw new common_1.NotFoundException('Đánh giá không tồn tại');
        if (!review.userId || review.userId.toString() !== user.id) {
            throw new common_1.ForbiddenException('Không có quyền chỉnh sửa.');
        }
        if (review.editCount > 0) {
            throw new common_1.ForbiddenException('Chỉ được phép chỉnh sửa đánh giá 1 lần.');
        }
        const windowDays = this.configService.get('REVIEW_EDIT_WINDOW_DAYS', business_logic_1.BUSINESS_CONSTANTS.REVIEW.EDIT_WINDOW_DAYS);
        const isExpired = (0, dayjs_1.default)().diff((0, dayjs_1.default)(review.createdAt), 'day') > windowDays;
        if (isExpired)
            throw new common_1.ForbiddenException(`Quá thời hạn chỉnh sửa (${windowDays} ngày).`);
        if (payload.rating)
            review.rating = payload.rating;
        if (payload.comment !== undefined)
            review.comment = payload.comment;
        review.editCount += 1;
        review.lastEditedAt = new Date();
        return this.reviewsRepository.save(review);
    }
    async findAllPublic(query) {
        const filter = { isVisible: true, targetType: 'trip' };
        if (query.companyId)
            filter.companyId = new mongoose_1.Types.ObjectId(query.companyId);
        if (query.tripId)
            filter.tripId = new mongoose_1.Types.ObjectId(query.tripId);
        if (query.rating)
            filter.rating = query.rating;
        return this.reviewsRepository.findAllPublic(filter);
    }
    async findAllForAdmin(query) {
        const filter = {};
        if (query.companyId)
            filter.companyId = new mongoose_1.Types.ObjectId(query.companyId);
        return this.reviewsRepository.findAllWithDetails(filter);
    }
    async toggleVisibility(id, isVisible) {
        return this.reviewsRepository.update(id, { isVisible });
    }
    async remove(id) {
        await this.reviewsRepository.delete(id);
    }
};
exports.ReviewsService = ReviewsService;
exports.ReviewsService = ReviewsService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)((0, common_1.forwardRef)(() => bookings_service_1.BookingsService))),
    __metadata("design:paramtypes", [typeof (_a = typeof reviews_repository_1.ReviewsRepository !== "undefined" && reviews_repository_1.ReviewsRepository) === "function" ? _a : Object, typeof (_b = typeof bookings_service_1.BookingsService !== "undefined" && bookings_service_1.BookingsService) === "function" ? _b : Object, typeof (_c = typeof bookings_repository_1.BookingsRepository !== "undefined" && bookings_repository_1.BookingsRepository) === "function" ? _c : Object, typeof (_d = typeof trips_service_1.TripsService !== "undefined" && trips_service_1.TripsService) === "function" ? _d : Object, typeof (_e = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _e : Object])
], ReviewsService);


/***/ }),
/* 148 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ReviewsRepository = void 0;
const common_1 = __webpack_require__(1);
const mongoose_1 = __webpack_require__(6);
const mongoose_2 = __webpack_require__(62);
const review_schema_1 = __webpack_require__(149);
let ReviewsRepository = class ReviewsRepository {
    constructor(reviewModel) {
        this.reviewModel = reviewModel;
    }
    async create(doc) {
        const newReview = new this.reviewModel(doc);
        return newReview.save();
    }
    async findById(id) {
        return this.reviewModel.findById(id).exec();
    }
    findByUserId(userId) {
        return this.reviewModel
            .find({ userId })
            .populate('tripId')
            .populate('companyId')
            .sort({ createdAt: -1 })
            .lean();
    }
    async findOne(filter) {
        return this.reviewModel.findOne(filter).exec();
    }
    async existsByBookingId(bookingId) {
        const exists = await this.reviewModel.exists({ bookingId });
        return !!exists;
    }
    async existsByBookingIdAndType(bookingId, targetType) {
        const exists = await this.reviewModel.exists({ bookingId, targetType });
        return !!exists;
    }
    async findAllPublic(filter) {
        return this.reviewModel
            .find(filter)
            .select('-userId')
            .sort({ createdAt: -1 })
            .exec();
    }
    async findAllWithDetails(filter) {
        return this.reviewModel
            .find(filter)
            .populate('userId', 'name email')
            .populate('companyId', 'name')
            .populate({
            path: 'tripId',
            select: 'route vehicleId departureTime',
            populate: [
                { path: 'route.fromLocationId', select: 'name' },
                { path: 'route.toLocationId', select: 'name' },
                { path: 'vehicleId', select: 'vehicleNumber' },
            ],
        })
            .populate('driverId', 'name phone')
            .sort({ createdAt: -1 })
            .exec();
    }
    async findDriverReviews(driverId, opts) {
        const limit = Math.min(Math.max(opts?.limit ?? 20, 1), 50);
        const skip = Math.max(opts?.skip ?? 0, 0);
        const filter = { targetType: 'driver', driverId };
        if (!opts?.includeHidden)
            filter.isVisible = true;
        return this.reviewModel
            .find(filter)
            .select('-userId')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .exec();
    }
    async getDriverRatingStats(driverId, includeHidden = false) {
        const match = { targetType: 'driver', driverId };
        if (!includeHidden)
            match.isVisible = true;
        const [agg] = await this.reviewModel
            .aggregate([
            { $match: match },
            {
                $group: {
                    _id: null,
                    avgRating: { $avg: '$rating' },
                    count: { $sum: 1 },
                    c1: {
                        $sum: {
                            $cond: [{ $eq: ['$rating', 1] }, 1, 0],
                        },
                    },
                    c2: {
                        $sum: {
                            $cond: [{ $eq: ['$rating', 2] }, 1, 0],
                        },
                    },
                    c3: {
                        $sum: {
                            $cond: [{ $eq: ['$rating', 3] }, 1, 0],
                        },
                    },
                    c4: {
                        $sum: {
                            $cond: [{ $eq: ['$rating', 4] }, 1, 0],
                        },
                    },
                    c5: {
                        $sum: {
                            $cond: [{ $eq: ['$rating', 5] }, 1, 0],
                        },
                    },
                },
            },
        ])
            .exec();
        return {
            avgRating: agg?.avgRating ? Number(agg.avgRating) : 0,
            count: agg?.count ?? 0,
            breakdown: {
                1: agg?.c1 ?? 0,
                2: agg?.c2 ?? 0,
                3: agg?.c3 ?? 0,
                4: agg?.c4 ?? 0,
                5: agg?.c5 ?? 0,
            },
        };
    }
    async save(review) {
        return review.save();
    }
    async update(id, updateData) {
        return this.reviewModel
            .findByIdAndUpdate(id, updateData, { new: true })
            .exec();
    }
    async delete(id) {
        await this.reviewModel.findByIdAndDelete(id).exec();
    }
};
exports.ReviewsRepository = ReviewsRepository;
exports.ReviewsRepository = ReviewsRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(review_schema_1.ReviewDefinition.name)),
    __metadata("design:paramtypes", [typeof (_a = typeof mongoose_2.Model !== "undefined" && mongoose_2.Model) === "function" ? _a : Object])
], ReviewsRepository);


/***/ }),
/* 149 */
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {

"use strict";

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a, _b, _c, _d, _e, _f, _g, _h;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ReviewSchema = exports.ReviewDefinition = void 0;
const mongoose_1 = __webpack_require__(6);
const mongoose_2 = __webpack_require__(62);
let ReviewDefinition = class ReviewDefinition {
};
exports.ReviewDefinition = ReviewDefinition;
__decorate([
    (0, mongoose_1.Prop)({
        type: String,
        enum: ['trip', 'driver'],
        default: 'trip',
        index: true,
    }),
    __metadata("design:type", String)
], ReviewDefinition.prototype, "targetType", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.Types.ObjectId,
        ref: 'UserDefinition',
        required: false,
        index: true,
    }),
    __metadata("design:type", typeof (_a = typeof mongoose_2.Types !== "undefined" && mongoose_2.Types.ObjectId) === "function" ? _a : Object)
], ReviewDefinition.prototype, "driverId", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.Types.ObjectId,
        ref: 'UserDefinition',
        index: true,
        required: false,
    }),
    __metadata("design:type", typeof (_b = typeof mongoose_2.Types !== "undefined" && mongoose_2.Types.ObjectId) === "function" ? _b : Object)
], ReviewDefinition.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, required: true }),
    __metadata("design:type", String)
], ReviewDefinition.prototype, "displayName", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.Types.ObjectId,
        ref: 'TripDefinition',
        required: true,
        index: true,
    }),
    __metadata("design:type", typeof (_c = typeof mongoose_2.Types !== "undefined" && mongoose_2.Types.ObjectId) === "function" ? _c : Object)
], ReviewDefinition.prototype, "tripId", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.Types.ObjectId,
        ref: 'CompanyDefinition',
        required: true,
        index: true,
    }),
    __metadata("design:type", typeof (_d = typeof mongoose_2.Types !== "undefined" && mongoose_2.Types.ObjectId) === "function" ? _d : Object)
], ReviewDefinition.prototype, "companyId", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.Types.ObjectId,
        ref: 'BookingDefinition',
        required: true,
        index: true,
    }),
    __metadata("design:type", typeof (_e = typeof mongoose_2.Types !== "undefined" && mongoose_2.Types.ObjectId) === "function" ? _e : Object)
], ReviewDefinition.prototype, "bookingId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, required: true, min: 1, max: 5, index: true }),
    __metadata("design:type", Number)
], ReviewDefinition.prototype, "rating", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, trim: true, maxlength: 2000 }),
    __metadata("design:type", String)
], ReviewDefinition.prototype, "comment", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: false }),
    __metadata("design:type", Boolean)
], ReviewDefinition.prototype, "isAnonymous", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, default: 0 }),
    __metadata("design:type", Number)
], ReviewDefinition.prototype, "editCount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date }),
    __metadata("design:type", typeof (_f = typeof Date !== "undefined" && Date) === "function" ? _f : Object)
], ReviewDefinition.prototype, "lastEditedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: true, index: true }),
    __metadata("design:type", Boolean)
], ReviewDefinition.prototype, "isVisible", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", typeof (_g = typeof Date !== "undefined" && Date) === "function" ? _g : Object)
], ReviewDefinition.prototype, "createdAt", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", typeof (_h = typeof Date !== "undefined" && Date) === "function" ? _h : Object)
], ReviewDefinition.prototype, "updatedAt", void 0);
exports.ReviewDefinition = ReviewDefinition = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'reviews' })
], ReviewDefinition);
exports.ReviewSchema = mongoose_1.SchemaFactory.createForClass(ReviewDefinition);
exports.ReviewSchema.index({ bookingId: 1, targetType: 1 }, { unique: true });
exports.ReviewSchema.index({ companyId: 1, createdAt: -1 });
exports.ReviewSchema.index({ tripId: 1, createdAt: -1 });
exports.ReviewSchema.index({ driverId: 1, createdAt: -1 });


/***/ })
/******/ 	]);
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module is referenced by other modules so it can't be inlined
/******/ 	var __webpack_exports__ = __webpack_require__(0);
/******/ 	
/******/ })()
;