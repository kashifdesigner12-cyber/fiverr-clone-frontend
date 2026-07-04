export const metadata = {
  title: "Settings | Fiverr Clone",
  description: "Manage your account settings, security, notifications, and preferences.",
};

export default function SettingsPage() {
  return (
    <div className="min-h-[calc(100vh-80px)] bg-gray-50 p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
            <p className="mt-2 text-gray-600">
              Manage your personal information, account security, notifications,
              and other preferences.
            </p>
          </div>

          <button className="rounded-lg bg-[#1DBF73] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#19a463]">
            Save Changes
          </button>
        </div>

        {/* Settings Cards */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Profile */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900">
              Profile Information
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Update your name, profile photo, contact details, and public
              information.
            </p>
          </div>

          {/* Security */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900">
              Security
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Change your password, enable two-factor authentication, and
              manage login security.
            </p>
          </div>

          {/* Notifications */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900">
              Notifications
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Control email, browser, and order notification preferences.
            </p>
          </div>

          {/* Billing */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900">
              Billing & Payments
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Manage payment methods, billing details, and transaction history.
            </p>
          </div>

          {/* Privacy */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900">
              Privacy
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Control profile visibility, data sharing, and privacy preferences.
            </p>
          </div>

          {/* Danger Zone */}
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
            <h2 className="text-lg font-semibold text-red-600">
              Danger Zone
            </h2>
            <p className="mt-2 text-sm text-red-500">
              Permanently deactivate or delete your account. This action cannot
              be undone.
            </p>

            <button className="mt-5 rounded-lg border border-red-500 px-5 py-2 text-sm font-medium text-red-600 transition hover:bg-red-500 hover:text-white">
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}