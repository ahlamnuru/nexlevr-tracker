import Link from "next/link";

export default function Thanks() {
  return (
    <main className="mx-auto max-w-lg px-5 py-24 text-center">
      <h1 className="text-4xl font-extrabold">
        Application received<span className="text-red-600">.</span>
      </h1>
      <p className="mt-4 text-neutral-400">
        Thanks for applying. We will be in touch.
      </p>
      <Link href="/" className="mt-8 inline-block text-red-500 hover:underline">
        Submit another
      </Link>
    </main>
  );
}