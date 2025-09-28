import Property from "../models/AirBnc.model";
import { IProperty } from "../types/PropertyInterface";
import { serviceSearchableFields } from "../utils/Constants";
import { QueryBuilder } from "../utils/QueryBuilder";
// Add rooms
const AddRoomService = async (payload: IProperty) => {
  const addServices = await Property.insertMany(payload);
  return addServices;
};

// get all rooms

const GetAllRoomService = async (query: Record<string, string>) => {
  const queryBuilder = new QueryBuilder(Property.find(), query);
  const result = queryBuilder
    .filter()
    .search(serviceSearchableFields)
    .paginate();
  const [data,GetMetaData] = await Promise.all([
    result.build(),
    queryBuilder.GetMetaData()

  ]);

  return {
    data,
    GetMetaData
  }
};
const GetAllRoomServiceByID = async (roomId: string) => {
  const data = await Property.findOne({ _id: roomId });

  return data;
};

export const AirBncServices = {
  AddRoomService,
  GetAllRoomService,
  GetAllRoomServiceByID,
};
