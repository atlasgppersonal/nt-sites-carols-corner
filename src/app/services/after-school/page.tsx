import Image from "next/image";

export default function AfterSchoolPage() {
  return (
    <div>
      <div
        className="relative py-20 bg-cover bg-center text-white"
        style={{ backgroundImage: `url('/images/after_school_header_bg.png')` }}
      >
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <h1 className="relative z-10 text-4xl font-bold text-center">After-School Programs</h1>
      </div>
      <div className="container mx-auto py-20 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">Fun & Educational Activities</h2>
            <p className="mb-4">
              Our after-school programs offer a safe, engaging, and enriching environment for children and teens. We provide a variety of activities, from homework assistance and tutoring to creative arts and language immersion.
            </p>
            <p>
              Our goal is to foster a love of learning and help your child develop new skills and friendships.
            </p>
          </div>
          <div>
            <Image
              src="/images/study_space_children_2.png"
              alt="After-school program"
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
