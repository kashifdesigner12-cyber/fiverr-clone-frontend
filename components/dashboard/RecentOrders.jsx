"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  Filter, 
  ChevronDown, 
  ChevronUp,
  Eye, 
  MoreVertical,
  CheckCircle,
  Clock,
  AlertCircle,
  XCircle,
  Star,
  User,
  Package,
  DollarSign,
  Calendar,
  ArrowUpDown
} from "lucide-react";

// Enhanced order data with more fields
const initialOrders = [
  {
    id: 1,
    buyer: {
      name: "John Smith",
      avatar: "https://ui-avatars.com/api/?name=John+Smith&background=6366f1&color=fff&size=32",
      email: "john@email.com",
      rating: 4.8,
    },
    gig: {
      title: "React Website Development",
      category: "Web Development",
      image: "https://picsum.photos/seed/react/48/48",
    },
    price: 180,
    date: "2024-12-15",
    status: "Completed",
    deliveryTime: "3 days",
    orderId: "ORD-001",
  },
  {
    id: 2,
    buyer: {
      name: "Sarah Johnson",
      avatar: "https://ui-avatars.com/api/?name=Sarah+Johnson&background=8b5cf6&color=fff&size=32",
      email: "sarah@email.com",
      rating: 4.9,
    },
    gig: {
      title: "Next.js Full Stack App",
      category: "Web Development",
      image: "https://picsum.photos/seed/nextjs/48/48",
    },
    price: 320,
    date: "2024-12-14",
    status: "In Progress",
    deliveryTime: "5 days",
    orderId: "ORD-002",
  },
  {
    id: 3,
    buyer: {
      name: "David Wilson",
      avatar: "https://ui-avatars.com/api/?name=David+Wilson&background=ec4899&color=fff&size=32",
      email: "david@email.com",
      rating: 4.7,
    },
    gig: {
      title: "Node.js REST API",
      category: "Backend Development",
      image: "https://picsum.photos/seed/node/48/48",
    },
    price: 220,
    date: "2024-12-13",
    status: "Pending",
    deliveryTime: "2 days",
    orderId: "ORD-003",
  },
  {
    id: 4,
    buyer: {
      name: "Emily Chen",
      avatar: "https://ui-avatars.com/api/?name=Emily+Chen&background=06b6d4&color=fff&size=32",
      email: "emily@email.com",
      rating: 5.0,
    },
    gig: {
      title: "Mobile App UI Design",
      category: "UI/UX Design",
      image: "https://picsum.photos/seed/uiux/48/48",
    },
    price: 450,
    date: "2024-12-12",
    status: "Completed",
    deliveryTime: "4 days",
    orderId: "ORD-004",
  },
  {
    id: 5,
    buyer: {
      name: "Michael Brown",
      avatar: "https://ui-avatars.com/api/?name=Michael+Brown&background=f59e0b&color=fff&size=32",
      email: "michael@email.com",
      rating: 4.6,
    },
    gig: {
      title: "E-commerce Website",
      category: "Web Development",
      image: "https://picsum.photos/seed/ecom/48/48",
    },
    price: 380,
    date: "2024-12-11",
    status: "In Progress",
    deliveryTime: "6 days",
    orderId: "ORD-005",
  },
];

const statusConfig = {
  "Completed": {
    icon: CheckCircle,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    progress: "100%",
  },
  "In Progress": {
    icon: Clock,
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    progress: "60%",
  },
  "Pending": {
    icon: AlertCircle,
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
    progress: "20%",
  },
  "Cancelled": {
    icon: XCircle,
    color: "text-red-600",
    bg: "bg-red-50",
    border: "border-red-200",
    progress: "0%",
  },
};

export default function RecentOrders() {
  const [orders, setOrders] = useState(initialOrders);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortField, setSortField] = useState("date");
  const [sortDirection, setSortDirection] = useState("desc");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showDropdown, setShowDropdown] = useState(null);

  // Filter and sort orders
  const filteredOrders = useMemo(() => {
    let filtered = orders;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(order =>
        order.buyer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.gig.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.orderId.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== "All") {
      filtered = filtered.filter(order => order.status === statusFilter);
    }

    // Sorting
    filtered.sort((a, b) => {
      let aVal, bVal;
      switch (sortField) {
        case "price":
          aVal = a.price;
          bVal = b.price;
          break;
        case "date":
          aVal = new Date(a.date);
          bVal = new Date(b.date);
          break;
        case "buyer":
          aVal = a.buyer.name;
          bVal = b.buyer.name;
          break;
        default:
          aVal = a[sortField];
          bVal = b[sortField];
      }
      if (aVal < bVal) return sortDirection === "asc" ? -1 : 1;
      if (aVal > bVal) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [orders, searchTerm, statusFilter, sortField, sortDirection]);

  const totalRevenue = filteredOrders.reduce((sum, order) => sum + order.price, 0);
  const avgOrderValue = filteredOrders.length > 0 ? totalRevenue / filteredOrders.length : 0;

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-3xl border border-gray-200 shadow-lg shadow-gray-100/50 overflow-hidden transition-all hover:shadow-xl"
    >
      {/* Header Section */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold text-gray-900">Recent Orders</h2>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-600">
                {filteredOrders.length} Orders
              </span>
            </div>
            <p className="mt-1 text-sm text-gray-500">
              ${totalRevenue.toLocaleString()} total revenue • Avg. ${avgOrderValue.toFixed(0)}/order
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search orders..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all w-48 lg:w-64"
              />
            </div>

            {/* Status Filter */}
            <div className="flex gap-1 rounded-xl border border-gray-200 bg-gray-50 p-1">
              {["All", "Completed", "In Progress", "Pending"].map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                    statusFilter === status
                      ? "bg-white text-gray-900 shadow-sm ring-1 ring-gray-200"
                      : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50/80 border-b border-gray-100">
            <tr>
              {[
                { label: "Order", field: "orderId" },
                { label: "Buyer", field: "buyer" },
                { label: "Gig", field: "gig" },
                { label: "Price", field: "price" },
                { label: "Date", field: "date" },
                { label: "Status", field: "status" },
                { label: "", field: "actions" },
              ].map((col) => (
                <th
                  key={col.field}
                  className="p-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-700 transition-colors"
                  onClick={() => col.field && handleSort(col.field)}
                >
                  <div className="flex items-center gap-2">
                    {col.label}
                    {col.field && (
                      <ArrowUpDown size={14} className="opacity-50" />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            <AnimatePresence>
              {filteredOrders.map((order, index) => {
                const StatusIcon = statusConfig[order.status]?.icon || CheckCircle;
                const statusStyle = statusConfig[order.status] || statusConfig["Completed"];

                return (
                  <motion.tr
                    key={order.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: index * 0.05 }}
                    className="group hover:bg-gray-50/50 transition-colors cursor-pointer"
                    onMouseEnter={() => setSelectedOrder(order.id)}
                    onMouseLeave={() => setSelectedOrder(null)}
                  >
                    {/* Order ID */}
                    <td className="p-4">
                      <span className="text-sm font-mono text-gray-600">
                        {order.orderId}
                      </span>
                    </td>

                    {/* Buyer */}
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={order.buyer.avatar}
                          alt={order.buyer.name}
                          className="h-9 w-9 rounded-full ring-2 ring-gray-100"
                        />
                        <div>
                          <p className="font-medium text-gray-900">{order.buyer.name}</p>
                          <div className="flex items-center gap-1 text-xs text-gray-500">
                            <Star size={12} className="fill-amber-400 text-amber-400" />
                            {order.buyer.rating}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Gig */}
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={order.gig.image}
                          alt={order.gig.title}
                          className="h-10 w-10 rounded-lg object-cover ring-1 ring-gray-200"
                        />
                        <div>
                          <p className="font-medium text-gray-900 line-clamp-1">
                            {order.gig.title}
                          </p>
                          <p className="text-xs text-gray-500">{order.gig.category}</p>
                        </div>
                      </div>
                    </td>

                    {/* Price */}
                    <td className="p-4">
                      <div className="flex items-center gap-1">
                        <DollarSign size={14} className="text-emerald-500" />
                        <span className="font-semibold text-emerald-600">
                          {order.price}
                        </span>
                      </div>
                    </td>

                    {/* Date */}
                    <td className="p-4">
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Calendar size={14} className="text-gray-400" />
                        {new Date(order.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </div>
                    </td>

                    {/* Status */}
                    <td className="p-4">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <span className={`inline-flex items-center gap-1.5 rounded-full ${statusStyle.bg} px-3 py-1 text-sm font-medium ${statusStyle.color}`}>
                            <StatusIcon size={14} />
                            {order.status}
                          </span>
                        </div>
                        <div className="w-24 h-1 bg-gray-200 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: statusStyle.progress }}
                            transition={{ duration: 1, delay: index * 0.1 }}
                            className={`h-full rounded-full ${
                              order.status === "Completed" ? "bg-emerald-500" :
                              order.status === "In Progress" ? "bg-blue-500" :
                              "bg-amber-500"
                            }`}
                          />
                        </div>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
                        >
                          <Eye size={16} />
                        </motion.button>
                        <div className="relative">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
                            onClick={() => setShowDropdown(showDropdown === order.id ? null : order.id)}
                          >
                            <MoreVertical size={16} />
                          </motion.button>
                          
                          <AnimatePresence>
                            {showDropdown === order.id && (
                              <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                                className="absolute right-0 mt-2 w-48 rounded-xl border border-gray-200 bg-white py-1 shadow-xl z-50"
                              >
                                {["View Details", "Contact Buyer", "Download Invoice", "Cancel Order"].map((action) => (
                                  <button
                                    key={action}
                                    className="w-full px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                    onClick={() => {
                                      setShowDropdown(null);
                                      // Handle action
                                    }}
                                  >
                                    {action}
                                  </button>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {filteredOrders.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16">
          <Package size={48} className="text-gray-300" />
          <p className="mt-4 text-gray-500 font-medium">No orders found</p>
          <p className="text-sm text-gray-400">Try adjusting your search or filters</p>
        </div>
      )}

      {/* Footer */}
      <div className="border-t border-gray-100 px-6 py-4 bg-gray-50/50">
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>
            Showing {filteredOrders.length} of {orders.length} orders
          </span>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 rounded-lg bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors text-sm">
              Previous
            </button>
            <button className="px-4 py-2 rounded-lg bg-emerald-500 text-white hover:bg-emerald-600 transition-colors text-sm">
              Next
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}