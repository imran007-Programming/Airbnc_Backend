"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AirBncServices = void 0;
const AirBnc_model_1 = __importDefault(require("../models/AirBnc.model"));
const Constants_1 = require("../utils/Constants");
const QueryBuilder_1 = require("../utils/QueryBuilder");
// Add rooms
const AddRoomService = async (payload) => {
    const addServices = await AirBnc_model_1.default.insertMany(payload);
    return addServices;
};
// get all rooms
const GetAllRoomService = async (query) => {
    const queryBuilder = new QueryBuilder_1.QueryBuilder(AirBnc_model_1.default.find(), query);
    const result = queryBuilder
        .filter()
        .search(Constants_1.serviceSearchableFields)
        .paginate();
    const [data, GetMetaData] = await Promise.all([
        result.build(),
        queryBuilder.GetMetaData()
    ]);
    return {
        data,
        GetMetaData
    };
};
const GetAllRoomServiceByID = async (roomId) => {
    const data = await AirBnc_model_1.default.findOne({ _id: roomId });
    return data;
};
exports.AirBncServices = {
    AddRoomService,
    GetAllRoomService,
    GetAllRoomServiceByID,
};
