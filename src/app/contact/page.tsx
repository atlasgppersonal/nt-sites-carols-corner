import Image from "next/image";

export default function ContactPage() {
  return (
    <div>
      <div
        className="relative py-20 bg-cover bg-center text-white"
        style={{ backgroundImage: `url('/images/contact_us_header_bg.png')` }}
      >
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <h1 className="relative z-10 text-4xl font-bold text-center">Contact Us</h1>
      </div>
      <div className="container mx-auto py-20 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
            <p className="mb-4">
              We'd love to hear from you! Whether you have questions about our classes, co-working space, or events, our team is here to help.
            </p>
            <address className="space-y-2 not-italic">
              <p><strong>Address:</strong> 123 Calle, El Poblado, Medellín, Colombia</p>
              <p><strong>Email:</strong> <a href="mailto:hola@caroscorner.co" className="text-primary hover:underline">hola@caroscorner.co</a></p>
              <p><strong>Phone:</strong> <a href="tel:+571234567890" className="text-primary hover:underline">+57 (123) 456-7890</a></p>
            </address>
            <div className="mt-8">
              <h3 className="text-2xl font-semibold mb-4">Our Location</h3>
              <p className="text-lg mb-4">Find us in the vibrant neighborhood of El Poblado, Medellín.</p>
              <Image
                src="/images/el_poblado_map.png"
                alt="Map of El Poblado, Medellin"
                width={600}
                height={400}
                className="rounded-lg shadow-md"
              />
            </div>
          </div>
          <div>
            <Image
              src="/images/contact_us_section_image.png"
              alt="Contact us"
              width={600}
              height={800}
              className="rounded-lg shadow-lg object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
