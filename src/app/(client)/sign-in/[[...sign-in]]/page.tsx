import { SignIn } from "@clerk/nextjs";

function SignInPage() {
  return (
    <div className="flex items-center justify-center min-h-screen w-full bg-white px-4 py-6 overflow-y-auto">
      <div className="align-middle my-auto mx-auto">
        <SignIn forceRedirectUrl="/dashboard" />
      </div>
    </div>
  );
}
export default SignInPage;
