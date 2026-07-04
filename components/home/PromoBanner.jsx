import Link from "next/link";

export default function PromoBanner() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="bg-[#4A1424] rounded-3xl overflow-hidden">

          <div className="px-10 md:px-20 py-20 flex flex-col items-center text-center">

            <h2 className="text-white text-4xl md:text-7xl font-light leading-tight">
              Freelance services at your{" "}
              <span className="text-[#FF7A3D] italic font-serif">
                fingertips
              </span>
            </h2>

            <Link
              href="/register"
              className="mt-12 bg-white text-black px-10 py-4 rounded-xl font-semibold text-xl hover:bg-gray-100 transition"
            >
              Join DevMarket
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}