"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NailStyleModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const nail_style_entity_1 = require("./nail-style.entity");
const nail_color_entity_1 = require("./nail-color.entity");
const nail_accessory_entity_1 = require("./nail-accessory.entity");
const nail_style_service_1 = require("./nail-style.service");
const nail_style_controller_1 = require("./nail-style.controller");
let NailStyleModule = class NailStyleModule {
};
exports.NailStyleModule = NailStyleModule;
exports.NailStyleModule = NailStyleModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([nail_style_entity_1.NailStyle, nail_color_entity_1.NailColor, nail_accessory_entity_1.NailAccessory])],
        controllers: [nail_style_controller_1.NailStyleController],
        providers: [nail_style_service_1.NailStyleService],
    })
], NailStyleModule);
//# sourceMappingURL=nail-style.module.js.map