"use client";
import { ICounter } from "@/interfaces/services/counter.interface";
import { EQueueStatus } from "@/interfaces/services/queue.interface";
import React from "react";
import Button from "../atoms/Button";
import Card from "../atoms/Card";
import Select from "../atoms/Select";
import CurrentQueueDisplay from "../molecules/CurrentQueueDisplay";
import { useCounterAppStore } from "@/stores/global-states/counter/counter-app.store";
import { useGetAllCounter } from "@/services/counter/wrapper.service";
import { useNextQueue, useSkipQueue } from "@/services/queue/wrapper.service";

interface CounterOperatorProps {
  className?: string;
}

const CounterOperator: React.FC<CounterOperatorProps> = ({ className }) => {
  const { selectedCounter, currentQueue, setSelectedCounter, setCurrentQueue } =
    useCounterAppStore();
  const { data: counterList } = useGetAllCounter();
  const { mutateAsync: nextQueue, isPending: isNextPending } = useNextQueue();
  const { mutateAsync: skipQueue, isPending: isSkipPending } = useSkipQueue();

  // const selectedCounter: ICounter | null = null;
  // const currentQueue: IQueue | null = null;
  const activeCounters: ICounter[] =
    counterList?.data?.filter((c: ICounter) => c.isActive) ?? [];

  const handleCounterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = Number(e.target.value);

    if (selectedId) {
      const counter = activeCounters.find((c) => c.id === selectedId) ?? null;

      setSelectedCounter(counter);

      setCurrentQueue(null);
    } else {
      setSelectedCounter(null);
      setCurrentQueue(null);
    }
  };

  const handleNextQueue = async () => {
    if (!selectedCounter?.id) return;
    const res = await nextQueue({ counter_id: selectedCounter.id });
    if (res.status && res.data?.queue) {
      setCurrentQueue(res.data.queue);
    } else {
      setCurrentQueue(null);
    }
  };

  const handleSkipQueue = async () => {
    if (!selectedCounter?.id) return;
    const res = await skipQueue({ counter_id: selectedCounter.id });

    if (res.status && res.data?.nextQueue) {
      setCurrentQueue(res.data.nextQueue);
    } else {
      setCurrentQueue(null);
    }
  };

  const displayQueueNumber =
    currentQueue?.queueNumber ?? (selectedCounter ? null : 0);
  // const displayStatus = currentQueue?.status ?? "RELEASED";
  const displayStatus: EQueueStatus = (currentQueue?.status ??
    "RELEASED") as EQueueStatus;

  return (
    <div className={className}>
      <Card className="mb-6">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">
          OPERATOR COUNTER
        </h2>
        <p className="text-center text-gray-600 mb-6">
          Panel untuk operator counter melayani antrian pengunjung
        </p>

        <Select
          label="Pilih Counter"
          fullWidth
          options={[
            { value: "", label: "Pilih Counter", disabled: true },
            ...activeCounters.map((counter) => ({
              value: counter.id.toString(),
              label: counter.name,
              disabled: false,
            })),
          ]}
          value={selectedCounter?.id?.toString() ?? ""}
          onChange={handleCounterChange}
        />
      </Card>

      {selectedCounter ? (
        <div className="space-y-6">
          <CurrentQueueDisplay
            counterName={selectedCounter.name}
            queueNumber={displayQueueNumber as number}
            status={displayStatus}
          />

          <div className="flex gap-4">
            <Button
              fullWidth
              leftIcon={
                <span className="material-symbols-outlined">arrow_forward</span>
              }
              onClick={handleNextQueue}
              isLoading={isNextPending}
              disabled={isNextPending}
            >
              Panggil Antrian Berikutnya
            </Button>

            {currentQueue && (
              <Button
                fullWidth
                variant="danger"
                leftIcon={
                  <span className="material-symbols-outlined">skip_next</span>
                }
                onClick={handleSkipQueue}
                isLoading={isSkipPending}
                disabled={isSkipPending}
              >
                Lewati Antrian
              </Button>
            )}
          </div>
        </div>
      ) : (
        <Card variant="outline" className="text-center py-8 text-gray-500">
          Silahkan pilih counter untuk mulai melayani antrian
        </Card>
      )}
    </div>
  );
};

export default CounterOperator;
