import Link from "next/link";
import DogIcon from "@/components/DogIcon";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAF9F6] flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-8">
        {/* Dog Icon */}
        <div className="flex justify-center">
          <DogIcon />
        </div>

        {/* Heading */}
        <h1 className="text-3xl md:text-4xl font-semibold text-[#2C2C2C] text-center">
          Save a Dog Today
        </h1>

        {/* Subtext */}
        <p className="text-[#2C2C2C] text-center text-base md:text-lg px-4">
          Mark a dog's location to connect with nearby helpers and volunteers.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col gap-4 pt-4">
          <Link
            href="/help-dog"
            className="bg-[#2C2C2C] text-white rounded-2xl py-4 px-6 text-center font-medium text-lg hover:bg-[#1a1a1a] transition-colors active:scale-[0.98]"
          >
            Help a Dog Nearby
          </Link>

          <Link
            href="/find-help"
            className="bg-white border-2 border-[#2C2C2C] text-[#2C2C2C] rounded-2xl py-4 px-6 text-center font-medium text-lg hover:bg-[#f5f5f5] transition-colors active:scale-[0.98]"
          >
            Find Help Around You
          </Link>
        </div>
      </div>
    </main>
  );
}