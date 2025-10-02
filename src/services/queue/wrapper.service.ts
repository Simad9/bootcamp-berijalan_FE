"use client";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiGetQueueMetrics } from "./api.service";
import {

} from "@/interfaces/services/queue.interface";
import toast from "react-hot-toast";

const QUEUE_KEYS = {
  all: ["queue"] as const,
  byId: (id: number) => ["queue", id] as const,
};

export const useGetQueueMetrics = () => {
  return useQuery({
    queryKey: [QUEUE_KEYS.all],
    queryFn: () => apiGetQueueMetrics(),
    refetchOnWindowFocus: false,
  })
}