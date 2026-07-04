import Image from "next/image";
import Container from "../ui/Container";

const companies = [
  {
    name: "Google",
    logo: "/logos/google.png",
    width: 120,
    height: 40,
  },
  {
    name: "Microsoft",
    logo: "/logos/microsoft.png",
    width: 140,
    height: 40,
  },
  {
    name: "Amazon",
    logo: "/logos/amazon.png",
    width: 120,
    height: 40,
  },
  {
    name: "Netflix",
    logo: "/logos/netflix.png",
    width: 120,
    height: 40,
  },
  {
    name: "Meta",
    logo: "/logos/meta.png",
    width: 110,
    height: 40,
  },
];

export default function TrustedBy() {
  return (
    <section className="py-20 bg-gradient-to-b from-white via-slate-50 to-white">

      <Container>

        <div className="text-center">

          <span className="inline-block rounded-full bg-green-100 px-4 py-2 text-sm font-semibold uppercase tracking-widest text-green-700">
            Trusted Worldwide
          </span>

          <h2 className="mt-5 text-4xl font-bold text-gray-900 md:text-5xl">
            Trusted by Top Companies
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">
            Thousands of businesses hire talented freelancers through
            <span className="font-semibold text-green-600">
              {" "}DevMarket
            </span>
            {" "}to build websites, apps, brands and digital products.
          </p>

        </div>

        {/* Company Logos */}

        <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5">

          {companies.map((company) => (

            <div
              key={company.name}
              className="
                group
                relative
                overflow-hidden
                rounded-2xl
                border
                border-gray-200
                bg-white
                h-32
                flex
                items-center
                justify-center
                shadow-sm
                transition-all
                duration-300
                hover:-translate-y-2
                hover:border-green-500
                hover:shadow-2xl
              "
            >

              <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-2xl">

                <Image
                  src={company.logo}
                  alt={company.name}
                  width={company.width}
                  height={company.height}
                  className="
                    max-h-[55%]
                    max-w-[80%]
                    object-contain
                    grayscale
                    opacity-70
                    transition-all
                    duration-300
                    ease-in-out
                    group-hover:scale-110
                    group-hover:grayscale-0
                    group-hover:opacity-100
                  "
                />

              </div>

            </div>

          ))}

        </div>
                {/* Bottom Stats */}

        <div className="mt-20 grid grid-cols-2 gap-8 lg:grid-cols-4">

          <div className="text-center">
            <h3 className="text-4xl font-bold text-green-600">
              10K+
            </h3>

            <p className="mt-2 text-gray-500">
              Active Clients
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-4xl font-bold text-green-600">
              50K+
            </h3>

            <p className="mt-2 text-gray-500">
              Freelancers
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-4xl font-bold text-green-600">
              100K+
            </h3>

            <p className="mt-2 text-gray-500">
              Completed Projects
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-4xl font-bold text-green-600">
              99%
            </h3>

            <p className="mt-2 text-gray-500">
              Client Satisfaction
            </p>
          </div>

        </div>

      </Container>

    </section>
  );
}