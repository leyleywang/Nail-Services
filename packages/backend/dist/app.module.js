"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const config_1 = require("@nestjs/config");
const nail_artist_module_1 = require("./nail-artist/nail-artist.module");
const nail_style_module_1 = require("./nail-style/nail-style.module");
const booking_module_1 = require("./booking/booking.module");
const user_module_1 = require("./user/user.module");
const after_sales_module_1 = require("./after-sales/after-sales.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            typeorm_1.TypeOrmModule.forRoot({
                type: 'sqlite',
                database: 'nail-services.db',
                entities: [__dirname + '/**/*.entity{.ts,.js}'],
                synchronize: true,
            }),
            nail_artist_module_1.NailArtistModule,
            nail_style_module_1.NailStyleModule,
            booking_module_1.BookingModule,
            user_module_1.UserModule,
            after_sales_module_1.AfterSalesModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map