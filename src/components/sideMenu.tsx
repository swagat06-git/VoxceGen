"use client";

import { PlayCircleIcon, SpeechIcon } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import React from "react";

function SideMenu() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="z-[20] bg-white md:bg-[#f6f9fc] p-2 md:p-6 fixed bottom-0 left-0 right-0 border-t border-[#e3e8ee] md:border-t-0 md:border-r md:right-auto md:bottom-auto md:w-[200px] md:top-[64px] md:h-full">
      <div className="flex flex-row md:flex-col gap-1">
        <div className="flex flex-row md:flex-col justify-around md:justify-between gap-2 w-full">
          <button
            type="button"
            className={`flex flex-row items-center p-2.5 md:p-3 rounded-lg transition-colors cursor-pointer ${
              pathname.endsWith("/dashboard") || pathname.includes("/interviews")
                ? "bg-[#635bff]/10 text-[#635bff] font-semibold"
                : "text-[#425466] hover:bg-white hover:text-[#0a2540]"
            }`}
            onClick={() => router.push("/dashboard")}
          >
            <PlayCircleIcon className="mr-2 h-5 w-5" />
            <p className="font-medium">Interviews</p>
          </button>
          <button
            type="button"
            className={`flex flex-row items-center p-2.5 md:p-3 rounded-lg transition-colors cursor-pointer ${
              pathname.endsWith("/interviewers")
                ? "bg-[#635bff]/10 text-[#635bff] font-semibold"
                : "text-[#425466] hover:bg-white hover:text-[#0a2540]"
            }`}
            onClick={() => router.push("/dashboard/interviewers")}
          >
            <SpeechIcon className="mr-2 h-5 w-5" />
            <p className="font-medium">Interviewers</p>
          </button>
        </div>
      </div>
    </div>
  );
}

export default SideMenu;
