"use client";

import CreateInterviewerButton from "@/components/dashboard/interviewer/createInterviewerButton";
import CreateInterviewerCard from "@/components/dashboard/interviewer/createInterviewerCard";
import InterviewerCard from "@/components/dashboard/interviewer/interviewerCard";
import { useInterviewers } from "@/contexts/interviewers.context";
import { ChevronLeft, ChevronRight } from "lucide-react";
import React from "react";

function Interviewers() {
  const { interviewers, interviewersLoading } = useInterviewers();

  const slideLeft = () => {
    const slider = document.getElementById("slider");
    if (slider) {
      slider.scrollLeft = slider.scrollLeft - 190;
    }
  };

  const slideRight = () => {
    const slider = document.getElementById("slider");
    if (slider) {
      slider.scrollLeft = slider.scrollLeft + 190;
    }
  };

  function InterviewersLoader() {
    return (
      <div className="flex">
        <div className="h-40 w-36 ml-1 mr-3 flex-none animate-pulse rounded-xl bg-gray-300" />
        <div className="h-40 w-36 ml-1 mr-3 flex-none animate-pulse rounded-xl bg-gray-300" />
        <div className="h-40 w-36 ml-1 mr-3 flex-none animate-pulse rounded-xl bg-gray-300" />
      </div>
    );
  }

  return (
    <main className="p-4 md:p-8 pt-0 md:ml-12 mr-auto rounded-md">
      <div className="flex flex-col items-left">
        <div className="flex flex-row mt-5">
          <div>
            <h2 className="mr-2 text-2xl font-semibold tracking-tight mt-3 text-[#0a2540]">
              Interviewers
            </h2>
            <h3 className="text-sm tracking-tight text-[#425466] font-medium">
              Powered by Gnani Timbre TTS &amp; Voice Cloning. Click a profile to inspect.
            </h3>
          </div>
        </div>
        <div className="relative flex items-center mt-4">
          <div
            id="slider"
            className="h-44 pt-2 overflow-x-scroll scroll whitespace-nowrap scroll-smooth scrollbar-hide w-full max-w-[44rem] flex items-center"
          >
            {interviewers.length === 0 && !interviewersLoading ? <CreateInterviewerButton /> : null}
            <CreateInterviewerCard />
            {!interviewersLoading ? (
              <>
                {interviewers.map((interviewer) => (
                  <InterviewerCard key={String(interviewer.id)} interviewer={interviewer} />
                ))}
              </>
            ) : (
              <InterviewersLoader />
            )}
          </div>
          {interviewers.length > 4 ? (
            <div className="flex-row justify-center items-center space-y-10">
              <ChevronRight
                className="opacity-50 cursor-pointer hover:opacity-100"
                size={40}
                onClick={slideRight}
              />
              <ChevronLeft
                className="opacity-50 cursor-pointer hover:opacity-100"
                size={40}
                onClick={() => slideLeft()}
              />
            </div>
          ) : null}
        </div>
      </div>
    </main>
  );
}

export default Interviewers;
