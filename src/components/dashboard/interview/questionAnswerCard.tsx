import { CardTitle } from "@/components/ui/card";

interface QuestionCardProps {
  questionNumber: number;
  question: string;
  answer: string;
}

function QuestionAnswerCard({ questionNumber, question, answer }: QuestionCardProps) {
  return (
    <>
      <div className="border border-[#e3e8ee] shadow-sm mb-2 bg-white rounded-2xl py-2.5 px-2">
        <div className="flex flex-row items-start">
          <CardTitle className="text-base min-w-[38px] text-[#635bff] bg-[#635bff]/10 rounded-full p-1 mx-2 sm:mx-3 shrink-0">
            <p className="my-auto text-center">{questionNumber}</p>
          </CardTitle>
          <div className="flex flex-col p-1 min-w-0 break-words">
            <p className="font-medium">{question}</p>
            <p>{answer}</p>
          </div>
        </div>
      </div>
    </>
  );
}
export default QuestionAnswerCard;
