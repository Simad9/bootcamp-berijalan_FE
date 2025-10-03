"use server";
import { satellite } from "@/config/api.config";
import { APIBaseResponse } from "@/interfaces/api.interface";
import {
  ICounter,
  ICounterResponse,
  ICreateCounterRequest,
  IUpdateCounterRequest,
} from "@/interfaces/services/counter.interface";
import { errorMessage } from "@/utils/error.util";

const API_BASE_PATH = "/api/v1/counters";

// GetAllCounter = get = /
export const apiGetAllCounter = async () => {
  try {
    const res = await satellite.get<APIBaseResponse<ICounter[]>>(
      `${API_BASE_PATH}/`
    );
    return res.data;
  } catch (error) {
    return errorMessage<ICounter[]>(error);
  }
};

// GetCounterById = get = /:id
export const apiGetCounterById = async (id: number) => {
  try {
    const res = await satellite.get<APIBaseResponse<ICounter>>(
      `${API_BASE_PATH}/ ${id}`
    );
    return res.data;
  } catch (error) {
    return errorMessage<ICounter>(error);
  }
};

// CreateCounter = post = /create
export const apiCreateCounter = async (data: ICreateCounterRequest) => {
  try {
    const res = await satellite.post<APIBaseResponse<ICounterResponse>>(
      `${API_BASE_PATH}/create`,
      data
    );
    return res.data;
  } catch (error) {
    return errorMessage<ICounterResponse>(error);
  }
};

// UpdateCounter = put = /:id
export const apiUpdateCounter = async (data: IUpdateCounterRequest) => {
  try {
    const id = data.id;
    delete data.id;
     const res = await satellite.put<APIBaseResponse<ICounterResponse>>(
      `${API_BASE_PATH}/${id}`,
      data
    );
    return res.data;
  } catch (error) {
    return errorMessage<ICounterResponse>(error);
  }
};

// DeleteCounter = delete = /:id
export const apiDeleteCounter = async (id: number) => {
  try {
    const res = await satellite.delete<APIBaseResponse<{ success: boolean }>>(
      `${API_BASE_PATH}/${id}`
    );
    return res.data;
  } catch (error) {
    return errorMessage<{ success: boolean }>(error);
  }
}