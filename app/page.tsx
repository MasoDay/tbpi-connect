import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-20">
        <div className="max-w-6xl mx-auto px-8">
          <h1 className="text-5xl font-bold mb-4">
            Welcome to TBPI Connect
          </h1>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl">
            A supportive community connecting survivors of Traumatic Brachial Plexus Injuries. Share resources, find peer support, and connect with others on similar recovery journeys.
          </p>
          <div className="flex gap-4">
            <Link
              href="/auth/signup"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50"
            >
              Join TBPI Connect
            </Link>
            <Link
              href="/directory"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600"
            >
              Explore Community
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">
            How TBPI Connect Helps
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="text-xl font-bold mb-2">Community Directory</h3>
              <p className="text-gray-700">
                Find and connect with other TBPI survivors. Filter by injury type, recovery stage, location, and shared interests.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-xl font-bold mb-2">Resources Library</h3>
              <p className="text-gray-700">
                Access guides, PT protocols, recovery stories, and expert interviews curated by the community.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-bold mb-2">Peer Matching</h3>
              <p className="text-gray-700">
                Get matched with compatible peers for support partnerships based on injury profile and interests.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Connect?</h2>
          <p className="text-xl text-gray-700 mb-8">
            Join thousands of TBPI survivors finding support and building hope together.
          </p>
          <Link
            href="/auth/signup"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 inline-block"
          >
            Create Your Account
          </Link>
        </div>
      </section>
    </div>
  );
}
