import { SignUp } from "@clerk/nextjs";

function SignUpPage() {
  return (
    <div className="flex items-center justify-center min-h-screen w-full bg-white px-4 py-6 overflow-y-auto">
      <div className="align-middle my-auto mx-auto">
        <SignUp forceRedirectUrl="/dashboard" />
      </div>
    </div>
  );
}
export default SignUpPage;
