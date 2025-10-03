"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  INextQueueRequest,
  IReleaseQueueRequest,
  IResetQueuesRequest,
  ISkipQueueRequest,
  IQueue,
} from "@/interfaces/services/queue.interface";
import toast from "react-hot-toast";
import {
  apiGetQueueMetrics,
  apiPostClaim,
  apiGetCurrent,
  apiPostNext,
  apiPostRelease,
  apiPostReset,
  apiPostSkip,
} from "./api.service";
import { APIBaseResponse } from "@/interfaces/api.interface";

const QUEUE_KEYS = {
  all: ["queues"] as const,
  metrics: ["queues", "metrics"] as const,
  current: ["queues", "current"] as const,
  search: (query: string) => ["queues", "search", query] as const,
};

export const useGetQueueMetrics = () => {
  return useQuery({
    queryKey: QUEUE_KEYS.metrics,
    queryFn: () => apiGetQueueMetrics(),
    // Data metrik relatif statis
    refetchOnWindowFocus: false,
  });
};

export const useGetCurrentQueues = () => {
  return useQuery({
    queryKey: QUEUE_KEYS.current,
    queryFn: () => apiGetCurrent(),
    // Set refresh otomatis untuk display antrian
    refetchInterval: 10000, 
    refetchOnWindowFocus: false,
  });
};

export const useSearchQueue = (query: string) => {
  // Hook hanya aktif jika ada query (teks pencarian)
  const enabled = !!query;
  
  return useQuery({
    queryKey: QUEUE_KEYS.search(query),
    // Mengembalikan response sukses dengan array kosong IQueue[]
    queryFn: async () => ({ status: true, message: "OK", data: [] as IQueue[] }) as APIBaseResponse<IQueue[]>,
    enabled: enabled,
    refetchOnWindowFocus: false,
  });
};

export const useClaimQueue = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: () => apiPostClaim(),
        onSuccess: (response) => {
            if (response && response.status === true) {
                // Invalidate data yang diubah (metrik dan daftar antrian di display)
                queryClient.invalidateQueries({ queryKey: QUEUE_KEYS.metrics });
                queryClient.invalidateQueries({ queryKey: QUEUE_KEYS.current });
                toast.success("Nomor antrian berhasil diambil");
            } 
            // Error handling diurus oleh global config (query.config.ts)
        },
    });
};

export const useReleaseQueue = () => {
    const queryClient = useQueryClient();
    return useMutation({
        // Sesuaikan dengan data yang dikirim (IReleaseQueueRequest)
        mutationFn: (data: IReleaseQueueRequest) => apiPostRelease(data),
        onSuccess: (response) => {
            if (response && response.status === true) {
                queryClient.invalidateQueries({ queryKey: QUEUE_KEYS.metrics });
                queryClient.invalidateQueries({ queryKey: QUEUE_KEYS.current });
                toast.success("Nomor antrian berhasil dilepaskan");
            } 
        },
    });
};

export const useNextQueue = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: INextQueueRequest) => apiPostNext(data),
        onSuccess: (response) => {
            if (response && response.status === true) {
                queryClient.invalidateQueries({ queryKey: QUEUE_KEYS.metrics });
                queryClient.invalidateQueries({ queryKey: QUEUE_KEYS.current });
                toast.success("Berhasil memproses antrian berikutnya");
            }
        },
    });
};

export const useSkipQueue = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: ISkipQueueRequest) => apiPostSkip(data),
        onSuccess: (response) => {
            if (response && response.status === true) {
                queryClient.invalidateQueries({ queryKey: QUEUE_KEYS.metrics });
                queryClient.invalidateQueries({ queryKey: QUEUE_KEYS.current });
                toast.success("Berhasil melewati antrian");
            }
        },
    });
};

export const useResetQueues = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: IResetQueuesRequest) => apiPostReset(data),
        onSuccess: (response) => {
            if (response && response.status === true) {
                // Invalidate semua data terkait antrian
                queryClient.invalidateQueries({ queryKey: QUEUE_KEYS.all }); 
                toast.success("Berhasil mereset antrian");
            }
        },
    });
}