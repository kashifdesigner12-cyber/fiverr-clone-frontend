"use client";

const transactions = [
  {
    id: "#TR1021",
    client: "John Smith",
    amount: "$220",
    date: "12 Jun 2026",
    status: "Completed",
  },
  {
    id: "#TR1022",
    client: "Sarah",
    amount: "$120",
    date: "10 Jun 2026",
    status: "Pending",
  },
  {
    id: "#TR1023",
    client: "David",
    amount: "$540",
    date: "08 Jun 2026",
    status: "Completed",
  },
];

export default function TransactionsTable() {
  return (
    <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">

      <div className="p-6 border-b">

        <h2 className="text-xl font-bold">

          Recent Transactions

        </h2>

      </div>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-gray-50">

            <tr>

              <th className="text-left p-5">
                Transaction
              </th>

              <th className="text-left p-5">
                Client
              </th>

              <th className="text-left p-5">
                Amount
              </th>

              <th className="text-left p-5">
                Date
              </th>

              <th className="text-left p-5">
                Status
              </th>

            </tr>

          </thead>

          <tbody>
                      {transactions.map((transaction) => (
            <tr
              key={transaction.id}
              className="border-b hover:bg-gray-50 transition"
            >
              {/* Transaction ID */}

              <td className="p-5 font-semibold text-gray-900">
                {transaction.id}
              </td>

              {/* Client */}

              <td className="p-5">
                <div className="flex items-center gap-3">

                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center font-bold text-green-600">
                    {transaction.client.charAt(0)}
                  </div>

                  <div>

                    <h4 className="font-semibold">
                      {transaction.client}
                    </h4>

                    <p className="text-sm text-gray-500">
                      Buyer
                    </p>

                  </div>

                </div>
              </td>

              {/* Amount */}

              <td className="p-5">

                <span className="font-bold text-green-600 text-lg">
                  {transaction.amount}
                </span>

              </td>

              {/* Date */}

              <td className="p-5 text-gray-600">
                {transaction.date}
              </td>

              {/* Status */}

              <td className="p-5">

                <span
                  className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    transaction.status === "Completed"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {transaction.status}
                </span>

              </td>

              {/* Actions */}

              <td className="p-5">

                <div className="flex items-center gap-3">

                  {/* View */}

                  <button className="px-4 py-2 rounded-lg border border-blue-200 text-blue-600 hover:bg-blue-50 transition">
                    View
                  </button>

                  {/* Invoice */}

                  <button className="px-4 py-2 rounded-lg border border-green-200 text-green-600 hover:bg-green-50 transition">
                    Invoice
                  </button>

                </div>

              </td>

            </tr>
          ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}
          