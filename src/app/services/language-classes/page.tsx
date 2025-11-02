
import Image from "next/image";

export default function ClassesPage() {
  return (
    <div>
      <div
        className="relative py-20 bg-cover bg-center text-white"
        style={{ backgroundImage: `url('/images/classes_header_bg.png')` }}
      >
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <h1 className="relative z-10 text-4xl font-bold text-center">Language Classes</h1>
      </div>
      <div className="container mx-auto py-20 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">Master Spanish with Us</h2>
            <p className="mb-4">
              Our language classes are designed for all levels, from complete beginners to advanced speakers. We focus on conversational skills, practical grammar, and cultural immersion to help you become a confident and fluent Spanish speaker.
            </p>
            <p className="mb-4">
              Choose from small group classes or personalized one-on-one lessons with our experienced, native-speaking instructors.
            </p>
          </div>
          <div>
            <Image
              src="/images/study_space_children_1.png"
              alt="Language class"
              width={600}
              height={400}
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mt-20">
          <div>
            <Image
              src="/images/study_space_children_2.png"
              alt="Language class"
              width={600}
              height={400}
              className="rounded-lg shadow-lg"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-4">Master English: Unlock Global Opportunities</h2>
            <p className="mb-4">
              At Caro's Conversation Corner, we believe that mastering English opens doors to a world of opportunities, both personal and professional. Our comprehensive English programs are designed for learners of all levels, from beginners taking their first steps to advanced speakers aiming for fluency and nuanced communication. Whether you're looking to enhance your career prospects, prepare for international exams, or simply connect with a wider global community, our expert instructors provide engaging and effective lessons tailored to your goals.
            </p>
            <p className="mb-4">
              Our methodology focuses on practical conversation, immersive activities, and a supportive learning environment. We integrate real-world scenarios, cultural insights, and interactive exercises to ensure you not only learn the language but also gain confidence in using it. Join our vibrant community and embark on your journey to English proficiency, right here in Medellín.
            </p>
            <h3 className="text-2xl font-bold mb-2">Key Features:</h3>
            <ul className="list-disc list-inside">
              <li>Tailored Curriculum: Programs designed for all proficiency levels (A1-C2).</li>
              <li>Experienced Instructors: Native and highly qualified teachers passionate about language education.</li>
              <li>Interactive Learning: Emphasis on speaking, listening, and real-life communication.</li>
              <li>Flexible Scheduling: Options to fit your busy lifestyle.</li>
              <li>Supportive Community: Learn and grow with fellow students in a friendly atmosphere.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
