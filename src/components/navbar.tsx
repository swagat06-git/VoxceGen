import { OrganizationSwitcher, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import React from "react";

function Navbar() {
  return (
    <div className="fixed inset-x-0 top-0 bg-white/95 backdrop-blur border-b border-[#e3e8ee] z-[10] h-fit py-3.5">
      <div className="flex items-center justify-between h-full gap-2 px-3 md:px-8 mx-auto">
        <div className="flex flex-row gap-2 md:gap-3 justify-center items-center min-w-0">
          <Link href={"/dashboard"} className="flex items-center gap-2 shrink-0">
            <p className="px-1 md:px-2 py-1 text-lg md:text-2xl font-bold text-[#0a2540]">
              Voxce<span className="text-[#635bff]">Gen</span>{" "}
              <span className="text-xs font-semibold text-[#635bff] bg-[#635bff]/10 px-2 py-0.5 rounded-full">
                Gnani.ai
              </span>
            </p>
          </Link>
          <p className="my-auto text-xl text-[#cbd5e1]">/</p>
          <div className="my-auto">
            <OrganizationSwitcher
              afterCreateOrganizationUrl="/dashboard"
              hidePersonal={true}
              afterSelectOrganizationUrl="/dashboard"
              afterLeaveOrganizationUrl="/dashboard"
              appearance={{
                variables: {
                  fontSize: "0.9rem",
                },
              }}
            />
          </div>
        </div>
        <div className="flex items-center">
          <UserButton signInUrl="/sign-in" />
        </div>
      </div>
    </div>
  );
}

export default Navbar;
