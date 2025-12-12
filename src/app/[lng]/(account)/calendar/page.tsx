"use client";

import AllBannersWrapper from "../_components/all-banners-wrapper";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import {
  EventInput,
  DateSelectArg,
  EventClickArg,
  EventDropArg,
} from "@fullcalendar/core";
import {
  useGetUserPlansQuery,
  useCreateOrUpdatePlanStepsMutation,
  useDeletePlanStepMutation,
  useCompletePlanMutation,
} from "@/api/userCoursesApi/userCoursesApi";
import { PlanStep, PlanStatus } from "@/api/userCoursesApi/userCoursesModels";
import { showModal } from "@/modals/store/modal.store";
import { useAppDispatch } from "@/store/store";
import { useMemo } from "react";
import CalendarPlanModal from "./_components/calendar-plan-modal";

const ProfilePage = () => {
  const dispatch = useAppDispatch();
  const { data: userPlansData, refetch: refetchPlans } = useGetUserPlansQuery(
    {}
  );
  const [createOrUpdatePlanSteps] = useCreateOrUpdatePlanStepsMutation();
  const [deletePlanStep] = useDeletePlanStepMutation();
  const [completePlan] = useCompletePlanMutation();

  const getStatusColor = (status?: PlanStatus) => {
    switch (status) {
      case PlanStatus.NotStarted:
        return "#a30049"; // Gradient
      case PlanStatus.InProgress:
        return "#ffc107"; // Yellow
      case PlanStatus.Completed:
        return "#28a745"; // Green
      default:
        return "#007bff";
    }
  };
  const calendarEvents: EventInput[] = useMemo(() => {
    if (!userPlansData?.plans) return [];

    return userPlansData.plans.map((plan: PlanStep) => ({
      id: plan.id,
      title: plan.comment,
      start: plan.date,
      allDay: true,
      backgroundColor: getStatusColor(plan.status),
      borderColor: getStatusColor(plan.status),
      extendedProps: {
        planStep: plan,
      },
    }));
  }, [userPlansData?.plans]);

  const handleDateSelect = (selectInfo: DateSelectArg) => {
    dispatch(
      showModal(
        <CalendarPlanModal
          selectedDate={selectInfo.start}
          onSubmit={(planData) => handleCreatePlan(planData)}
          onRefresh={refetchPlans}
        />
      )
    );
  };
  const handleEventClick = (clickInfo: EventClickArg) => {
    const { planStep } = clickInfo.event.extendedProps;

    dispatch(
      showModal(
        <CalendarPlanModal
          selectedDate={clickInfo.event.start}
          existingPlan={planStep}
          onSubmit={(planData) => handleUpdatePlan({ ...planData })}
          onDelete={() => handleDeletePlan(planStep.id)}
          onRefresh={refetchPlans}
        />
      )
    );
  };
  const handleCreatePlan = async (planData: any) => {
    try {
      await createOrUpdatePlanSteps({
        planStep: {
          comment: planData.comment,
          date: planData.date,
        },
      }).unwrap();
      refetchPlans();
    } catch (error) {
      console.error("Failed to create plan:", error);
    }
  };
  const handleUpdatePlan = async (planData: any) => {
    try {
      await createOrUpdatePlanSteps({
        planStep: {
          id: planData.id,
          comment: planData.comment,
          date: planData.date,
        },
      }).unwrap();
      refetchPlans();
    } catch (error) {
      console.error("Failed to update plan:", error);
    }
  };

  const handleDeletePlan = async (planId: string) => {
    try {
      await deletePlanStep({
        planStepId: planId,
      }).unwrap();
      refetchPlans();
    } catch (error) {
      console.error("Failed to delete plan:", error);
    }
  };
  const handleEventDrop = async (info: EventDropArg) => {
    const { planStep } = info.event.extendedProps;

    if (!info.event.start) {
      info.revert();
      return;
    }

    try {
      await createOrUpdatePlanSteps({
        planStep: {
          id: planStep.id,
          comment: planStep.comment,
          date: info.event.start,
        },
      }).unwrap();
      refetchPlans();
    } catch (error) {
      console.error("Failed to update plan date:", error);
      info.revert();
    }
  };

  const handleCompletePlan = async (planId: string) => {
    try {
      await completePlan({
        planId: planId,
      }).unwrap();
      refetchPlans();
    } catch (error) {
      console.error("Failed to complete plan:", error);
    }
  };
  const renderEventContent = (eventInfo: any) => {
    const { planStep } = eventInfo.event.extendedProps;
    const isCompleted = planStep.status === PlanStatus.Completed;

    return (
      <div
      className="calendar-event-content"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "2px 4px",
          width: "100%",
          height: "100%",
          backgroundColor: eventInfo.event.backgroundColor,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.filter = "brightness(0.8)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.filter = "brightness(1)";
        }}
      >
        <span
          style={{
        flex: 1,
        fontSize: "11px",
        textDecoration: isCompleted ? "line-through" : "none",
        opacity: isCompleted ? 0.7 : 1,
        color: "white",
          }}
        >
          {eventInfo.event.title}
        </span>
          <button
        className="calendar-complete-btn"
        onClick={(e) => {
          e.stopPropagation();
          handleCompletePlan(planStep.id);
        }}
        disabled={isCompleted}
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.2)",
          border: "1px solid rgba(255, 255, 255, 0.4)",
          borderRadius: "3px",
          cursor: "pointer",
          color: "white",
          fontSize: "10px",
          width: "16px",
          height: "16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginLeft: "4px",
          padding: "0",
          outline: "none",
          boxShadow: "none"
        }}
          >
        {isCompleted && "✓"}
          </button>
      </div>
    );
  };

  return (
    <AllBannersWrapper>
      <div className="calendar-container">
        <FullCalendar
          plugins={[dayGridPlugin, interactionPlugin]}
          headerToolbar={{
            left: "prev,next today",
            right: "title",
          }}
          initialView="dayGridMonth"
          nowIndicator={true}
          editable={true}
          selectable={true}
          selectMirror={true}
          events={calendarEvents}
          select={handleDateSelect}
          eventClick={handleEventClick}
          eventDrop={handleEventDrop}
          eventContent={renderEventContent}
        />
      </div>
    </AllBannersWrapper>
  );
};

export default ProfilePage;
