"use client";

import { PlayCircleIcon, SpeechIcon } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import React from "react";

function SideMenu() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="z-[20] bg-slate-100 p-2 md:p-6 fixed bottom-0 left-0 right-0 border-t md:border-t-0 md:right-auto md:bottom-auto md:w-[200px] md:top-[64px] md:h-full">
      <div className="flex flex-row md:flex-col gap-1">
        <div className="flex flex-row md:flex-col justify-around md:justify-between gap-2 w-full">
          <button
            type="button"
            className={`flex flex-row p-3 rounded-md hover:bg-slate-200 cursor-pointer ${
              pathname.endsWith("/dashboard") || pathname.includes("/interviews")
                ? "bg-indigo-200"
                : "bg-slate-100"
            }`}
            onClick={() => router.push("/dashboard")}
          >
            <PlayCircleIcon className="font-thin	 mr-2" />
            <p className="font-medium ">Interviews</p>
          </button>
          <button
            type="button"
            className={`flex flex-row p-3 rounded-md hover:bg-slate-200 cursor-pointer ${
              pathname.endsWith("/interviewers") ? "bg-indigo-200" : "bg-slate-100"
            }`}
            onClick={() => router.push("/dashboard/interviewers")}
          >
            <SpeechIcon className="font-thin mr-2" />
            <p className="font-medium ">Interviewers</p>
          </button>
        </div>
      </div>
    </div>
  );
}

export default SideMenu;
