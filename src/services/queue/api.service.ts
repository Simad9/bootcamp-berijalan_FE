"use server";
import { satellite } from "@/config/api.config";
import { APIBaseResponse } from "@/interfaces/api.interface";

import {
  IClaimQueueResponse,
  ICurrentQueuesResponse,
  IGetQueueMetricsResponse,
  INextQueueRequest,
  INextQueueResponse,
  IReleaseQueueRequest,
  IResetQueuesRequest,
  IResetQueuesResponse,
  ISkipQueueRequest,
  ISkipQueueResponse,
} from "@/interfaces/services/queue.interface";
// import { setToken } from "@/utils/cookie.util";
import { errorMessage } from "@/utils/error.util";
// import { cookies } from "next/headers";
// import { redirect, RedirectType } from "next/navigation";

const API_BASE_PATH = "/api/v1/queues";

// Dashboard - `/metrics` = Get
export const apiGetQueueMetrics = async () => {
  try {
    const res = await satellite.get<APIBaseResponse<IGetQueueMetricsResponse>>(
      `${API_BASE_PATH}/metrics`
    );
    return res.data;
  } catch (error) {
    return errorMessage<IGetQueueMetricsResponse>(error);
  }
};

// `/claim` = post
export const apiPostClaim = async () => {
  try {
    const res = await satellite.post<APIBaseResponse<IClaimQueueResponse>>(
      `${API_BASE_PATH}/claim`
    );

    return res.data;
  } catch (error) {
    return errorMessage<IClaimQueueResponse>(error);
  }
};

// `/release` = post
export const apiPostRelease = async (data: IReleaseQueueRequest) => {
  try {
    const res = await satellite.post<APIBaseResponse<IReleaseQueueRequest>>(
      `${API_BASE_PATH}/release`,
      data
    );

//     const res = await satellite.post<APIBaseResponse<{ success: boolean }>>(
//       `${API_BASE_PATH}/release`,
//       data
//     );

    return res.data;
  } catch (error) {
    return errorMessage<IReleaseQueueRequest>(error);
    // return errorMessage<{ success: boolean }>(error);
  }
};

// `/current` = get
export const apiGetCurrent = async () => {
  try {
    const res = await satellite.get<APIBaseResponse<ICurrentQueuesResponse>>(
      `${API_BASE_PATH}/current`
    );
    return res.data;
  } catch (error) {
    return errorMessage<ICurrentQueuesResponse>(error);
  }
};

// `/search` = get

// `/next` = post
export const apiPostNext = async (body: INextQueueRequest) => {
  try {
    const res = await satellite.post<APIBaseResponse<INextQueueResponse>>(
      `${API_BASE_PATH}/next`,
      body
    );
    return res.data;
  } catch (error) {
    return errorMessage<INextQueueResponse>(error);
  }
};

// `/skip` = post
export const apiPostSkip = async (body: ISkipQueueRequest) => {
  try {
    const res = await satellite.post<APIBaseResponse<ISkipQueueResponse>>(
      `${API_BASE_PATH}/skip`,
      body
    );
    return res.data;
  } catch (error) {
    return errorMessage<ISkipQueueResponse>(error);
  }
};

// `/reset` = post
export const apiPostReset = async (body: IResetQueuesRequest) => {
  try {
    const res = await satellite.post<APIBaseResponse<IResetQueuesResponse>>(
      `${API_BASE_PATH}/reset`,
      body
    );
    return res.data;
  } catch (error) {
    return errorMessage<IResetQueuesResponse>(error);
  }
};
