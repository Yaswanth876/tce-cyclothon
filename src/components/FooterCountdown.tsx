"use client";

import { Fragment, useEffect, useState } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  hasStarted: boolean;
}

interface FooterCountdownProps {
  targetTimestamp: number;
  eventDateLabel?: string;
  className?: string;
}

function getTimeLeft(targetTimestamp: number): TimeLeft {
  const remainingMilliseconds = Math.max(0, targetTimestamp - Date.now());
  if (remainingMilliseconds === 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      hasStarted: true,
    };
  }

  const totalSeconds = Math.ceil(remainingMilliseconds / 1000);
  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3_600),
    minutes: Math.floor((totalSeconds % 3_600) / 60),
    seconds: totalSeconds % 60,
    hasStarted: false,
  };
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function FooterCountdown({
  targetTimestamp,
  eventDateLabel = "14 Feb 2027 · 06:00 AM IST",
  className = "",
}: FooterCountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    let intervalId = 0;

    const updateCountdown = () => {
      const nextTimeLeft = getTimeLeft(targetTimestamp);
      setTimeLeft(nextTimeLeft);
      if (nextTimeLeft.hasStarted && intervalId) {
        window.clearInterval(intervalId);
      }
    };

    intervalId = window.setInterval(updateCountdown, 1000);
    updateCountdown();
    return () => window.clearInterval(intervalId);
  }, [targetTimestamp]);

  const displayTime: TimeLeft = timeLeft ?? {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    hasStarted: false,
  };

  const units = [
    { value: displayTime.days, label: "Days" },
    { value: displayTime.hours, label: "Hours" },
    { value: displayTime.minutes, label: "Mins" },
    { value: displayTime.seconds, label: "Secs" },
  ];

  return (
    <div className={`flex flex-col items-center ${className}`.trim()}>
      <div
        role="timer"
        aria-live="off"
        aria-label={
          displayTime.hasStarted
            ? "The Cyclothon has started. Time remaining: 0 days, 0 hours, 0 minutes, 0 seconds"
            : timeLeft
              ? `Time remaining until the Cyclothon starts: ${displayTime.days} days, ${displayTime.hours} hours, ${displayTime.minutes} minutes, ${displayTime.seconds} seconds`
              : `Countdown to the Cyclothon on ${eventDateLabel}`
        }
        className="inline-flex max-w-full flex-nowrap items-start justify-center gap-x-2.5 sm:gap-x-4 md:gap-x-5"
      >
        {units.map(({ value, label }, index) => (
          <Fragment key={label}>
            <div className="flex flex-col items-center">
              <span key={value} className="countdown-value whitespace-nowrap text-[clamp(1.5rem,6.5vw,3.5rem)] font-light leading-none tracking-[-0.02em] text-white tabular-nums">
                {pad(value)}
              </span>
              <span className="mt-2 text-[10px] font-medium uppercase tracking-[0.16em] text-white/55 sm:text-[11px] sm:tracking-[0.18em]">
                {label}
              </span>
            </div>
            {index < units.length - 1 && (
              <span
                aria-hidden="true"
                className="select-none text-[clamp(1.5rem,6.5vw,3.5rem)] font-light leading-none text-white/70"
              >
                :
              </span>
            )}
          </Fragment>
        ))}
      </div>

      {displayTime.hasStarted && (
        <p
          role="status"
          aria-live="polite"
          className="mt-3 text-sm font-medium text-soft-mint"
        >
          The Cyclothon has started!
        </p>
      )}
    </div>
  );
}
