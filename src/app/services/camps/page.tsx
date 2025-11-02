import Image from "next/image";

export default function CampsPage() {
  return (
    <div>
      <div
        className="relative py-20 bg-cover bg-center text-white"
        style={{ backgroundImage: `url('/images/camps_header_bg.png')` }}
      >
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <h1 className="relative z-10 text-4xl font-bold text-center">Seasonal Camps</h1>
      </div>
      <div className="container mx-auto py-20 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">Immersive Language Adventures</h2>
            <p className="mb-4">
              Our seasonal camps offer a unique opportunity for children and teens to immerse themselves in a new language and culture. We combine fun, interactive language lessons with exciting cultural activities, excursions, and games.
            </p>
            <p>
              Whether it's a summer of Spanish or a winter of English, our camps provide an unforgettable experience of learning and adventure.
            </p>
          </div>
          <div>
            <Image
              src="/images/camps_section_image.png"
              alt="Seasonal camp"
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
