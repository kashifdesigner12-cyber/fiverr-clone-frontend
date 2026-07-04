export const metadata = {
  title: "Wishlist | Fiverr Clone",
  description: "Manage your saved services and favorite gigs.",
};

export default function WishlistPage() {
  return (
    <div className="min-h-[calc(100vh-80px)] bg-gray-50 p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Wishlist</h1>
            <p className="mt-2 text-gray-600">
              View and manage the gigs you've saved for later.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center shadow-sm">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <span className="text-3xl">💚</span>
          </div>

          <h2 className="mt-6 text-2xl font-semibold text-gray-900">
            Your wishlist is empty
          </h2>

          <p className="mt-3 text-gray-600">
            Save your favorite gigs to access them quickly anytime.
          </p>

          <button className="mt-8 rounded-lg bg-[#1DBF73] px-6 py-3 font-semibold text-white transition hover:bg-[#19a463]">
            Browse Services
          </button>
        </div>
      </div>
    </div>
  );
}