import { useEffect, useState, useCallback } from "react";
import {
  Users, Clock, UserCheck, UserX,
  RefreshCw, CalendarDays, LogIn, LogOut
} from "lucide-react";

const API_URL =
  import.meta.env.VITE_API_URL ||
  "https://visitflow-backend.onrender.com";

function Dashboard({ token, role }) {
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  // Fetch Visitors
  const fetchVisitors = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/api/visitors`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to load visitor data"
        );
      }

      setVisitors(data);

    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (token) {
      fetchVisitors();
    }
  }, [token, fetchVisitors]);

  // Update Visitor Status
  const updateStatus = async (id, status) => {
    try {
      setUpdatingId(id);
      setError("");

      const response = await fetch(
        `${API_URL}/api/visitors/${id}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ status })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Status update failed"
        );
      }

      setVisitors((prev) =>
        prev.map((visitor) =>
          visitor._id === id ? data.visitor : visitor
        )
      );

    } catch (err) {
      setError(err.message || "Status update failed");
    } finally {
      setUpdatingId(null);
    }
  };

  // Dashboard Statistics
  const totalVisitors = visitors.length;

  const pending = visitors.filter(
    (v) => v.status === "Pending"
  ).length;

  const checkedIn = visitors.filter(
    (v) => v.status === "Checked In"
  ).length;

  const checkedOut = visitors.filter(
    (v) => v.status === "Checked Out"
  ).length;

  const stats = [
    {
      title: "Total Visitors",
      value: totalVisitors,
      icon: Users,
      color: "from-indigo-500 to-blue-600"
    },
    {
      title: "Pending",
      value: pending,
      icon: Clock,
      color: "from-amber-400 to-orange-500"
    },
    {
      title: "Checked In",
      value: checkedIn,
      icon: UserCheck,
      color: "from-emerald-400 to-green-600"
    },
    {
      title: "Checked Out",
      value: checkedOut,
      icon: UserX,
      color: "from-rose-400 to-red-600"
    }
  ];

  const statusStyle = {
    Pending: "bg-amber-50 text-amber-700",
    "Checked In": "bg-emerald-50 text-emerald-700",
    "Checked Out": "bg-rose-50 text-rose-700"
  };

  const canUpdateStatus =
    role === "Admin" || role === "Security";

  return (
    <div className="min-h-screen space-y-7 bg-slate-50 p-4 sm:p-8">

      {/* Dashboard Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">
            VISITFLOW / OVERVIEW
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-slate-800">
            Dashboard
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Welcome to your Visitor Management Dashboard.
          </p>
        </div>

        <button
          onClick={fetchVisitors}
          disabled={loading}
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-indigo-700 disabled:opacity-50"
        >
          <RefreshCw size={17} />
          Refresh Data
        </button>

      </div>

      {/* Error Message */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Statistics Cards */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    {stat.title}
                  </p>

                  <h2 className="mt-3 text-3xl font-extrabold text-slate-800">
                    {loading ? "..." : stat.value}
                  </h2>
                </div>

                <div
                  className={`rounded-2xl bg-gradient-to-br ${stat.color} p-4 text-white shadow-md`}
                >
                  <Icon size={25} />
                </div>

              </div>
            </div>
          );
        })}

      </div>

      {/* Recent Visitors */}
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-6">

          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Recent Visitors
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Latest visitor registrations
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-600">
            <CalendarDays size={15} />
            Live Database Records
          </div>

        </div>

        {loading ? (
          <p className="p-8 text-center text-slate-500">
            Loading visitor records...
          </p>
        ) : visitors.length === 0 ? (
          <p className="p-8 text-center text-slate-500">
            No visitor registrations found.
          </p>
        ) : (

          <div className="overflow-x-auto">

            <table className="w-full min-w-[850px] text-left text-sm">

              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-4">Visitor Name</th>
                  <th className="px-6 py-4">Person to Meet</th>
                  <th className="px-6 py-4">Visit Date</th>
                  <th className="px-6 py-4">Purpose</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">

                {visitors.slice(0, 10).map((visitor) => (

                  <tr
                    key={visitor._id}
                    className="transition hover:bg-slate-50"
                  >

                    <td className="px-6 py-4 font-semibold text-slate-800">
                      {visitor.name}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {visitor.host}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {visitor.date}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {visitor.purpose}
                    </td>

                    <td className="px-6 py-4">

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          statusStyle[visitor.status] ||
                          "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {visitor.status}
                      </span>

                    </td>

                    <td className="px-6 py-4">

                      <div className="flex items-center gap-2">

                        {!canUpdateStatus && (
                          <span className="text-xs text-slate-400">
                            View Only
                          </span>
                        )}

                        {canUpdateStatus &&
                          visitor.status === "Pending" && (

                          <button
                            onClick={() =>
                              updateStatus(
                                visitor._id,
                                "Checked In"
                              )
                            }
                            disabled={updatingId === visitor._id}
                            className="flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                          >
                            <LogIn size={14} />
                            Check In
                          </button>

                        )}

                        {canUpdateStatus &&
                          visitor.status === "Checked In" && (

                          <button
                            onClick={() =>
                              updateStatus(
                                visitor._id,
                                "Checked Out"
                              )
                            }
                            disabled={updatingId === visitor._id}
                            className="flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-2 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-50"
                          >
                            <LogOut size={14} />
                            Check Out
                          </button>

                        )}

                        {canUpdateStatus &&
                          visitor.status === "Checked Out" && (

                          <span className="text-xs font-semibold text-slate-400">
                            Visit Completed
                          </span>

                        )}

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  );
}

export default Dashboard;