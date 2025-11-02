import Image from "next/image";

export default function CoWorkingPage() {
  return (
    <div>
      <div
        className="relative py-20 bg-cover bg-center text-white"
        style={{ backgroundImage: `url('/images/coworking_header_bg.png')` }}
      >
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <h1 className="relative z-10 text-4xl font-bold text-center">Co-working Space</h1>
      </div>
      <div className="container mx-auto py-20 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">Your Productive Oasis</h2>
            <p className="mb-4">
              Our co-working space is designed for digital nomads, freelancers, and professionals seeking a quiet, comfortable, and inspiring environment to work. Enjoy high-speed internet, ergonomic seating, and a collaborative atmosphere.
            </p>
            <p>
              Join our community and connect with like-minded individuals from around the world.
            </p>
          </div>
          <div>
            <Image
              src="/images/coworking_space_1.png"
              alt="Co-working space"
              width={600}
              height={400}
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
