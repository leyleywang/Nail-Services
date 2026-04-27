"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NailArtistModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const nail_artist_entity_1 = require("./nail-artist.entity");
const portfolio_entity_1 = require("./portfolio.entity");
const review_entity_1 = require("./review.entity");
const nail_artist_service_1 = require("./nail-artist.service");
const nail_artist_controller_1 = require("./nail-artist.controller");
let NailArtistModule = class NailArtistModule {
};
exports.NailArtistModule = NailArtistModule;
exports.NailArtistModule = NailArtistModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([nail_artist_entity_1.NailArtist, portfolio_entity_1.Portfolio, review_entity_1.Review])],
        controllers: [nail_artist_controller_1.NailArtistController],
        providers: [nail_artist_service_1.NailArtistService],
    })
], NailArtistModule);
//# sourceMappingURL=nail-artist.module.js.map