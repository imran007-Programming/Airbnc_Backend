import { Request, Response } from "express";
import { AirBncServices } from "../services/AirBncServices";

const AddRoomService = async (req: Request, res: Response) => {
  try {
    const data = await AirBncServices.AddRoomService(req.body);

    res.status(201).send({
      success: true,
      message: "Room service create successfully",
      data
    });
  } catch (error) {
    res.status(500).send(error);
  }
};

/* Get all rooms Services */

const GetRoomService = async (req: Request, res: Response) => {
    const query = req.query as Record<string, string>;
  try {
    const data = await AirBncServices.GetAllRoomService(query);
  

    res.status(201).send({
      success: true,
      message: "Rooms Services Retrived successfully",
      data:data.data,
      meta:data.GetMetaData
      
    });
  } catch (error) {
    res.status(500).send(error);
  }
};


/* Get service by id */
const GetRoomServiceById=async(req:Request,res:Response)=>{
  const roomId =req.params.roomId
try {
    const data = await AirBncServices.GetAllRoomServiceByID(roomId);
      
    res.status(201).send({
      success: true,
      message: "Rooms Services Retrived successfully",
      data
       
    });
  } catch (error) {
    res.status(500).send(error);
  }
}

export const AirBncController = {
  AddRoomService,
  GetRoomService,
  GetRoomServiceById
};
