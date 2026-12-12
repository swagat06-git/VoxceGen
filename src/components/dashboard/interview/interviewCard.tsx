import MiniLoader from "@/components/loaders/mini-loader/miniLoader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { InterviewerService } from "@/services/interviewers.service";
import { ResponseService } from "@/services/responses.service";
import axios from "axios";
import { ArrowUpRight, Copy, CopyCheck } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface Props {
  name: string | null;
  interviewerId: bigint;
  id: string;
  url: string;
  readableSlug: string;
}

const base_url = process.env.NEXT_PUBLIC_LIVE_URL || "localhost:3000";

function InterviewCard({ name, interviewerId, id, url, readableSlug }: Props) {
  const [copied, setCopied] = useState(false);
  const [responseCount, setResponseCount] = useState<number | null>(null);
  const [isFetching, setIsFetching] = useState(false);
  const [img, setImg] = useState("");

  // biome-ignore lint/correctness/useExhaustiveDependencies: run on mount
  useEffect(() => {
    const fetchInterviewer = async () => {
      const interviewer = await InterviewerService.getInterviewer(interviewerId);
      setImg(interviewer?.image || "/interviewers/Lisa.png");
    };
    fetchInterviewer();
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: run on mount
  useEffect(() => {
    const fetchResponses = async () => {
      try {
        const responses = await ResponseService.getAllResponses(id);
        setResponseCount(responses.length);
        if (responses.length > 0) {
          setIsFetching(true);
          for (const response of responses) {
            if (!response.is_analysed) {
              try {
                const result = await axios.post("/api/get-call", {
                  id: response.call_id,
                });

                if (result.status !== 200) {
                  throw new Error(`HTTP error! status: ${result.status}`);
                }
              } catch (error) {
                console.error(
                  `Failed to call api/get-call for response id ${response.call_id}:`,
                  error,
                );
              }
            }
          }
          setIsFetching(false);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchResponses();
  }, []);

  const protocol = base_url.includes("localhost") ? "http" : "https";
  const cleanBase = base_url.replace(/^https?:\/\//, "");
  const fullShareUrl = readableSlug
    ? `${protocol}://${cleanBase}/call/${readableSlug}`
    : url?.startsWith("http")
      ? url
      : `${protocol}://${cleanBase}/call/${id}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(fullShareUrl).then(
      () => {
        setCopied(true);
        toast.success("The link to your interview has been copied to your clipboard.", {
          position: "bottom-right",
          duration: 3000,
        });
        setTimeout(() => {
          setCopied(false);
        }, 2000);
      },
      (err) => {
        console.error("Failed to copy interview link:", err?.message);
        toast.error("Failed to copy interview link.", {
          position: "bottom-right",
          duration: 3000,
        });
      },
    );
  };

  const handleJumpToInterview = (event: React.MouseEvent) => {
    event.stopPropagation();
    event.preventDefault();
    const interviewUrl = readableSlug ? `/call/${readableSlug}` : `/call/${id}`;
    window.open(interviewUrl, "_blank");
  };

  return (
    <a
      href={`/interviews/${id}`}
      style={{
        pointerEvents: isFetching ? "none" : "auto",
        cursor: isFetching ? "default" : "pointer",
      }}
    >
      <Card className="relative p-0 mt-4 inline-block cursor-pointer h-60 w-56 ml-1 mr-3 rounded-xl shrink-0 overflow-hidden border border-[#e3e8ee] bg-white shadow-sm hover:border-[#635bff]/50 hover:shadow-md transition-all">
        <CardContent className={`p-0 ${isFetching ? "opacity-60" : ""}`}>
          <div className="w-full h-40 overflow-hidden bg-gradient-to-br from-[#4f46e5] via-[#635bff] to-[#7c5cff] flex items-center text-center">
            <CardTitle className="w-full mt-3 mx-2 text-white text-lg break-words">
              {name}
              {isFetching && (
                <div className="z-100 mt-[-5px]">
                  <MiniLoader />
                </div>
              )}
            </CardTitle>
          </div>
          <div className="flex flex-row items-center mx-4 ">
            <div className="w-full overflow-hidden">
              {img && (
                <Image
                  src={img}
                  alt="Picture of the interviewer"
                  width={70}
                  height={70}
                  className="object-cover object-center"
                />
              )}
            </div>
            <div className="text-[#0a2540] text-sm font-semibold mt-2 mr-2 whitespace-nowrap">
              Responses:{" "}
              <span className="font-normal text-[#425466]">{responseCount?.toString() || 0}</span>
            </div>
          </div>
          <div className="absolute top-2 right-2 flex gap-1">
            <Button
              className="text-xs text-[#635bff] bg-white/95 hover:bg-white px-1 h-6"
              variant={"secondary"}
              onClick={handleJumpToInterview}
            >
              <ArrowUpRight size={16} />
            </Button>
            <Button
              className={`text-xs px-1 h-6 ${
                copied ? "bg-[#0a2540] text-white" : "text-[#635bff] bg-white/95 hover:bg-white"
              }`}
              variant={"secondary"}
              onClick={(event) => {
                event.stopPropagation();
                event.preventDefault();
                copyToClipboard();
              }}
            >
              {copied ? <CopyCheck size={16} /> : <Copy size={16} />}
            </Button>
          </div>
        </CardContent>
      </Card>
    </a>
  );
}

export default InterviewCard;
