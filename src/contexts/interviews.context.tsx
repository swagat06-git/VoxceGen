"use client";

import { InterviewService } from "@/services/interviews.service";
import type { Interview } from "@/types/interview";
import { useAuth, useClerk, useOrganization } from "@clerk/nextjs";
import React, { useContext, useState, type ReactNode, useEffect } from "react";

interface InterviewContextProps {
  interviews: Interview[];
  setInterviews: React.Dispatch<React.SetStateAction<Interview[]>>;
  getInterviewById: (interviewId: string) => Interview | null | any;
  interviewsLoading: boolean;
  setInterviewsLoading: (interviewsLoading: boolean) => void;
  fetchInterviews: () => void;
}

export const InterviewContext = React.createContext<InterviewContextProps>({
  interviews: [],
  setInterviews: () => {},
  getInterviewById: () => null,
  setInterviewsLoading: () => undefined,
  interviewsLoading: false,
  fetchInterviews: () => {},
});

interface InterviewProviderProps {
  children: ReactNode;
}

function SignedInInterviewSync({
  setInterviews,
  setInterviewsLoading,
  fetchRef,
}: {
  setInterviews: React.Dispatch<React.SetStateAction<Interview[]>>;
  setInterviewsLoading: (interviewsLoading: boolean) => void;
  fetchRef: React.MutableRefObject<() => void>;
}) {
  const { user } = useClerk();
  const { organization } = useOrganization();

  const fetchInterviews = async () => {
    try {
      setInterviewsLoading(true);
      const response = await InterviewService.getAllInterviews(
        user?.id as string,
        organization?.id as string,
      );
      setInterviewsLoading(false);
      setInterviews(response);
    } catch (error) {
      console.error(error);
    }
    setInterviewsLoading(false);
  };

  fetchRef.current = fetchInterviews;

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    if (organization?.id || user?.id) {
      fetchInterviews();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [organization?.id, user?.id]);

  return null;
}

export function InterviewProvider({ children }: InterviewProviderProps) {
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [interviewsLoading, setInterviewsLoading] = useState(false);
  const { isSignedIn } = useAuth();
  const fetchRef = React.useRef<() => void>(() => {});

  const fetchInterviews = () => {
    fetchRef.current();
  };

  const getInterviewById = async (interviewId: string) => {
    const response = await InterviewService.getInterviewById(interviewId);

    return response;
  };

  return (
    <InterviewContext.Provider
      value={{
        interviews,
        setInterviews,
        getInterviewById,
        interviewsLoading,
        setInterviewsLoading,
        fetchInterviews,
      }}
    >
      {isSignedIn ? (
        <SignedInInterviewSync
          setInterviews={setInterviews}
          setInterviewsLoading={setInterviewsLoading}
          fetchRef={fetchRef}
        />
      ) : null}
      {children}
    </InterviewContext.Provider>
  );
}

export const useInterviews = () => {
  const value = useContext(InterviewContext);

  return value;
};
