import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid min-h-svh items-center">
      <section className="p-8 sm:p-10">
        <span>404</span>
        <h1 className="mt-5 text-4xl font-semibold sm:text-5xl">Page not found</h1>
        <p className="mt-4 max-w-2xl">
          The page you’re looking for doesn’t exist (or it moved).
        </p>
        <div className="mt-6">
          <Link className="cursor-pointer underline" href="/">
            Go home
          </Link>
        </div>
      </section>
    </div>
  );
}
