export const metadata = {
  title: "My Profile | Fiverr Clone",
  description: "View and manage your Fiverr Clone profile.",
};

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col items-center gap-6 md:flex-row">
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#1DBF73] text-4xl font-bold text-white">
              K
            </div>

            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900">
                Kashif Raza
              </h1>

              <p className="mt-2 text-gray-600">
                Professional Web Developer
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <button className="rounded-lg bg-[#1DBF73] px-5 py-2 font-medium text-white hover:bg-[#19a463]">
                  Edit Profile
                </button>

                <button className="rounded-lg border border-gray-300 px-5 py-2 font-medium text-gray-700 hover:bg-gray-100">
                  Share Profile
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Sections */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">About</h2>
            <p className="mt-3 text-gray-600">
              Add your professional bio, experience, skills, and languages here.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Skills</h2>
            <p className="mt-3 text-gray-600">
              Showcase your technical and professional skills.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Statistics</h2>
            <p className="mt-3 text-gray-600">
              Orders, reviews, earnings, and profile performance will appear here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}