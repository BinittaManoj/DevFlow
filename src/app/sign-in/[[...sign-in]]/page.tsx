import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50">
      <SignIn appearance={{
        elements: {
          formButtonPrimary: "bg-neutral-900 hover:bg-neutral-800 text-sm normal-case",
          card: "border border-neutral-200 shadow-sm rounded-xl"
        }
      }} />
    </div>
  );
}