'use client';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

const timeBins = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, '0')}:00`);
const deviceIPs = Array.from({ length: 30 }, (_, i) => `192.168.1.${i + 100}`);

const generateHeatmapData = () => {
  return timeBins.map(time => ({
    time,
    ips: deviceIPs.map(ip => ({
      ip,
      traffic: Math.floor(Math.random() * 10000),
    })),
  }));
};

const getBackgroundColor = (traffic: number) => {
  if (traffic > 8000) return 'bg-red-500/80 hover:bg-red-500';
  if (traffic > 5000) return 'bg-orange-500/80 hover:bg-orange-500';
  if (traffic > 2000) return 'bg-yellow-500/80 hover:bg-yellow-500';
  if (traffic > 100) return 'bg-green-500/80 hover:bg-green-500';
  return 'bg-secondary hover:bg-accent';
};

export function TrafficHeatmap() {
    const data = generateHeatmapData();

    return (
        <TooltipProvider>
            <div className="overflow-x-auto">
                <div className="flex">
                    <div className="flex flex-col text-xs sticky left-0 bg-card">
                        <div className="h-8"></div>
                        {timeBins.map(time => (
                            <div key={time} className="h-6 flex items-center pr-2">{time}</div>
                        ))}
                    </div>
                    <div className="flex flex-col">
                        <div className="flex text-xs">
                            {deviceIPs.map(ip => (
                                <div key={ip} className="w-6 h-8 flex items-end justify-center">
                                    <span className="-rotate-90 origin-bottom-left whitespace-nowrap">{ip}</span>
                                </div>
                            ))}
                        </div>
                        {data.map(({ time, ips }) => (
                            <div key={time} className="flex">
                                {ips.map(({ ip, traffic }) => (
                                    <Tooltip key={`${time}-${ip}`} delayDuration={0}>
                                        <TooltipTrigger asChild>
                                            <div className={`w-6 h-6 m-px rounded ${getBackgroundColor(traffic)} transition-colors cursor-pointer`}></div>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>IP: {ip}</p>
                                            <p>Time: {time}</p>
                                            <p>Traffic: {traffic} bytes</p>
                                        </TooltipContent>
                                    </Tooltip>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </TooltipProvider>
    );
}
