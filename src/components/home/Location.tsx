"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

const localTime = new Intl.DateTimeFormat("en-AU", {
  timeZone: "Australia/Melbourne",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23"
});

export function Location() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => setTime(localTime.format(new Date()));
    update();
    const timer = window.setInterval(update, 10000);
    return () => window.clearInterval(timer);
  }, []);

  const Icon = time && (time < "06:00" || time >= "19:00") ? Moon : Sun;

  return (
    <p className="location">
      <Icon size={19} aria-hidden />
      Melbourne, Australia
      {time && <time dateTime={time}>{time}</time>}
    </p>
  );
}
