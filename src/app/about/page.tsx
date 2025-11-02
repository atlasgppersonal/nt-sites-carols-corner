import Image from "next/image";

export default function AboutPage() {
  return (
    <div>
      <div
        className="relative py-20 bg-cover bg-center text-white"
        style={{ backgroundImage: `url('/images/about_header_bg.png')` }}
      >
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <h1 className="relative z-10 text-4xl font-bold text-center">About Us</h1>
      </div>
      <div className="container mx-auto py-20 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center md:space-x-8">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p>
              Our mission is to provide an immersive and supportive environment where language learners and digital nomads can connect, grow, and thrive. We believe in the power of conversation to foster understanding and build community.
            </p>
          </div>
          <div className="md:w-1/2 mt-8 md:mt-0">
            <Image
              src="/images/about_mission_image.png"
              alt="Image representing mission and values"
              width={600}
              height={400}
              className="rounded-lg shadow-md"
            />
          </div>
        </div>
        <section className="py-16 bg-gray-50 mt-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-12">Meet Our Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="flex flex-col items-center">
                <Image
                  src="/images/caro_professional_v2.png"
                  alt="Carolina Madrid"
                  width={200}
                  height={200}
                  className="rounded-full object-cover mb-4 shadow-lg"
                />
                <h3 className="text-xl font-semibold">Carolina Madrid</h3>
                <p className="text-gray-600">Owner</p>
              </div>
              <div className="flex flex-col items-center">
                <Image
                  src="/images/jose_escobar_professional_v2.png"
                  alt="Jose Escobar"
                  width={200}
                  height={200}
                  className="rounded-full object-cover mb-4 shadow-lg"
                />
                <h3 className="text-xl font-semibold">Jose Escobar</h3>
                <p className="text-gray-600">COO</p>
              </div>
              <div className="flex flex-col items-center">
                <Image
                  src="/images/gio_pugliese_professional.png"
                  alt="Gio Pugliese"
                  width={200}
                  height={200}
                  className="rounded-full object-cover mb-4 shadow-lg"
                />
                <h3 className="text-xl font-semibold">Gio Pugliese</h3>
                <p className="text-gray-600">Marketing Manager</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
