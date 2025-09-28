"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const AirBncController_1 = require("../controllers/AirBncController");
const router = (0, express_1.Router)();
router.post("/addroomservice", AirBncController_1.AirBncController.AddRoomService);
router.get("/getallroomservice", AirBncController_1.AirBncController.GetRoomService);
router.get("/:roomId", AirBncController_1.AirBncController.GetRoomServiceById);
exports.default = router;
