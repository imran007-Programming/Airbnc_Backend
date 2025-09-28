import {Router} from "express"
import { AirBncController } from "../controllers/AirBncController";

const router=Router();

router.post("/addroomservice",AirBncController.AddRoomService);
router.get("/getallroomservice",AirBncController.GetRoomService);
router.get("/:roomId",AirBncController.GetRoomServiceById);

export default router