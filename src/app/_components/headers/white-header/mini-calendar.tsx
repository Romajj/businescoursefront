"use client";
import React, { useMemo } from "react";
import { useGetUserPlansQuery } from "@/api/userCoursesApi/userCoursesApi";
import { PlanStep, PlanStatus } from "@/api/userCoursesApi/userCoursesModels";
import { useRouter } from "next/navigation";
import { useTranslationWrapper } from "@/i18n/useTranslationWrapper";

interface MiniCalendarProps {
  className?: string;
}

const MiniCalendar: React.FC<MiniCalendarProps> = ({ className }) => {
  const { t } = useTranslationWrapper();
  const router = useRouter();
  const { data: userPlansData } = useGetUserPlansQuery({});

  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const firstDay = new Date(currentYear, currentMonth, 1);
  const lastDay = new Date(currentYear, currentMonth + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = firstDay.getDay();
  const getStatusColor = (status?: PlanStatus) => {
    switch (status) {
      case PlanStatus.NotStarted:
        return "#a30049"; // Gradient
      case PlanStatus.InProgress:
        return "#ffc107"; // Yellow
      case PlanStatus.Completed:
        return "#28a745"; // Green
      default:
        return "#a30049";
    }
  };

  const datesWithPlans = useMemo(() => {
    if (!userPlansData?.plans) return new Map();

    const dateStatusMap = new Map<string, PlanStatus[]>();
    userPlansData.plans.forEach((plan: PlanStep) => {
      const planDate = new Date(plan.date);
      if (
        planDate.getMonth() === currentMonth &&
        planDate.getFullYear() === currentYear
      ) {
        const dayKey = planDate.getDate().toString();
        const existingStatuses = dateStatusMap.get(dayKey) || [];
        existingStatuses.push(plan.status || PlanStatus.NotStarted);
        dateStatusMap.set(dayKey, existingStatuses);
      }
    });
    return dateStatusMap;
  }, [userPlansData?.plans, currentMonth, currentYear]);

  const calendarDays = [];

  for (let i = 0; i < startingDayOfWeek; i++) {
    calendarDays.push(
      <div key={`empty-${i}`} className="mini-calendar-day empty"></div>
    );
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const isToday =
      day === currentDate.getDate() &&
      currentMonth === currentDate.getMonth() &&
      currentYear === currentDate.getFullYear();

    const dayKey = day.toString();
    const planStatuses = datesWithPlans.get(dayKey) || [];
    const hasPlans = planStatuses.length > 0;

    // If multiple plans on same day, show the "highest priority" status
    // Priority: NotStarted > InProgress > Completed
    let primaryStatus = PlanStatus.Completed;
    if (planStatuses.includes(PlanStatus.NotStarted)) {
      primaryStatus = PlanStatus.NotStarted;
    } else if (planStatuses.includes(PlanStatus.InProgress)) {
      primaryStatus = PlanStatus.InProgress;
    }

    const dayStyle = hasPlans
      ? {
          backgroundColor: getStatusColor(primaryStatus),
          color: "white",
          borderRadius: "50%",
        }
      : {};

    calendarDays.push(
      <div
        key={day}
        className={`mini-calendar-day ${isToday ? "today" : ""} ${
          hasPlans ? "has-plans" : ""
        }`}
        style={dayStyle}
      >
        {day}
      </div>
    );
  }
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const weekDayNames = ["S", "M", "T", "W", "T", "F", "S"];

  const handleCalendarClick = () => {
    router.push("/calendar");
  };

  return (
    <div
      className={`mini-calendar ${className || ""}`}
      onClick={handleCalendarClick}
    >
      <div className="mini-calendar-header">
        <span className="mini-calendar-month">
          {monthNames[currentMonth]} {currentYear}
        </span>
      </div>{" "}
      <div className="mini-calendar-weekdays">
        {weekDayNames.map((day, index) => (
          <div key={index} className="mini-calendar-weekday">
            {day}
          </div>
        ))}
      </div>
      <div className="mini-calendar-days">{calendarDays}</div>
    </div>
  );
};

export default MiniCalendar;
