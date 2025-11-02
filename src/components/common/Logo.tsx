import Image from 'next/image';

export function Logo() {
  return (
    <div className="relative h-[100px] w-[400px] bg-transparent">
      <Image
        src="/images/linguahub_logo_transparent.png"
        alt="Caro's Conversation Corner Logo"
        fill
        className="object-contain"
        priority
      />
    </div>
  );
}
