import { SignupForm } from "../../components/signup-form";

export const metadata = { title: "Subscribe" };

export default function SubscribePage() {
  return (
    <div className="py-12">
      <h1 className="text-3xl font-bold tracking-tight">Subscribe</h1>
      <p className="mt-4 text-neutral-400">
        Enter your email to get new posts delivered straight to your inbox. No
        spam, unsubscribe anytime.
      </p>
      <div className="mt-8">
        <SignupForm />
      </div>
    </div>
  );
}
