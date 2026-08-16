export default function Newsletter() {
  return (
    <section className="py-32 px-6 bg-white border-t border-gray-100">
      <div className="max-w-xl mx-auto text-center reveal">
        <h2 className="font-primary text-3xl md:text-4xl mb-6">
          Join the Atelier
        </h2>
        <p className="text-sm text-text-secondary mb-10 font-light">
          Receive early access to collections, private events, and our weekly
          journal.
        </p>
        <form className="flex flex-col items-center gap-4">
          <input
            type="email"
            placeholder="Email Address"
            className="w-full md:w-96 border-b border-gray-300 py-3 text-center focus:outline-none focus:border-black transition-colors bg-transparent placeholder-gray-400 font-light text-sm"
          />
          <button
            type="submit"
            className="mt-8 text-xs uppercase tracking-[0.2em] hover:text-gray-500 transition"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
