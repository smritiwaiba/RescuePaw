import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="max-w-3xl mx-auto px-4 text-center py-20">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Every Paw Deserves <span className="text-orange-600">Rescue</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Spotted an injured dog? Report it in seconds. Our network of
            volunteers will respond and provide the care they need.
          </p>
          <Link
            href="/report"
            className="inline-block bg-orange-600 text-white text-lg font-semibold px-8 py-4 rounded-xl hover:bg-orange-700 transition shadow-lg hover:shadow-xl"
          >
            Report an Injured Dog
          </Link>
          <div className="mt-16 grid grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-orange-600">Quick</div>
              <p className="text-gray-500 mt-1">Submit in under 2 minutes</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600">Located</div>
              <p className="text-gray-500 mt-1">Pin exact location on map</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600">Tracked</div>
              <p className="text-gray-500 mt-1">Volunteers follow up fast</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
