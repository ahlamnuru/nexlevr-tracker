import ApplyForm from "./apply-form";

export default function Home() {
  return (
    <main className="mx-auto max-w-lg px-5 py-14">
      <h1 className="text-4xl font-extrabold tracking-tight">
        Apply to Nexlevr<span className="text-red-600">.</span>
      </h1>
      <p className="mb-8 mt-3 text-neutral-400">
        Tell us a little about yourself and pick your domain.
      </p>
      <ApplyForm />
    </main>
  );
}