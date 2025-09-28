"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AirBncController = void 0;
const AirBncServices_1 = require("../services/AirBncServices");
const AddRoomService = async (req, res) => {
    try {
        const data = await AirBncServices_1.AirBncServices.AddRoomService(req.body);
        res.status(201).send({
            success: true,
            message: "Room service create successfully",
            data
        });
    }
    catch (error) {
        res.status(500).send(error);
    }
};
/* Get all rooms Services */
const GetRoomService = async (req, res) => {
    const query = req.query;
    try {
        const data = await AirBncServices_1.AirBncServices.GetAllRoomService(query);
        res.status(201).send({
            success: true,
            message: "Rooms Services Retrived successfully",
            data: data.data,
            meta: data.GetMetaData
        });
    }
    catch (error) {
        res.status(500).send(error);
    }
};
/* Get service by id */
const GetRoomServiceById = async (req, res) => {
    const roomId = req.params.roomId;
    try {
        const data = await AirBncServices_1.AirBncServices.GetAllRoomServiceByID(roomId);
        res.status(201).send({
            success: true,
            message: "Rooms Services Retrived successfully",
            data
        });
    }
    catch (error) {
        res.status(500).send(error);
    }
};
exports.AirBncController = {
    AddRoomService,
    GetRoomService,
    GetRoomServiceById
};
