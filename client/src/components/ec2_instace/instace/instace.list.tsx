import axios from "axios";
import { useEffect, useState, useMemo } from "react";

const InstanceListApp = () => {
  const [stats, setStats] = useState<any>({});
  const [page, setPage] = useState(1);
  const [size] = useState(5); // Number of rows per page
  const [loading, setLoading] = useState(false);
  const [regionFilter, setRegionFilter] = useState("All");

  const fetchInstances = async (page: number) => {
    try {
      setLoading(true);
      const res = await axios.get(
        `http://localhost:5000/api/v1/instances/?page=${page}&size=${size}`
      );
      setStats(res.data);
    } catch (err) {
      console.error("Error fetching instances:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInstances(page);
  }, [page]);

  const totalPages = stats?.total ? Math.ceil(stats.total / size) : 1;

  const handleNext = () => {
    if (page < totalPages) setPage((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (page > 1) setPage((prev) => prev - 1);
  };

  // Frontend filter for region
  const filteredItems = useMemo(() => {
    if (regionFilter === "All") return stats?.items || [];
    return stats?.items?.filter((inst: any) => inst.region === regionFilter) || [];
  }, [stats, regionFilter]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">EC2 Inventory Dashboard</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white shadow-md rounded-lg p-4 border border-gray-200">
          <h2 className="text-gray-600 text-sm font-medium">
            Total Instances
          </h2>
          <p className="text-3xl font-bold text-blue-600 mt-2">
            {stats.total || 0}
          </p>
        </div>
      </div>

      {/* Region Filter Dropdown */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <label className="mr-2 text-sm font-medium text-gray-700">Filter by Region:</label>
          <select
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-1"
          >
            <option value="All">All</option>
            <option value="eu-north-1">eu-north-1</option>
            <option value="us-east-1">us-east-1</option>
            <option value="ap-south-1">ap-south-1</option>
          </select>
        </div>

        <p className="text-gray-600 text-sm">
          Page <span className="font-semibold">{page}</span> of{" "}
          <span className="font-semibold">{totalPages}</span>
        </p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto mb-4">
        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : (
          <table className="min-w-full border border-gray-300 shadow-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 border">Instance ID</th>
                <th className="p-2 border">Instance Name</th>
                <th className="p-2 border">Instance Type</th>
                <th className="p-2 border">Private IP</th>
                <th className="p-2 border">Public IP</th>
                <th className="p-2 border">Region</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems?.length > 0 ? (
                filteredItems.map((instance: any) => (
                  <tr key={instance._id} className="hover:bg-gray-50">
                    <td className="p-2 border font-mono">
                      {instance.instanceId}
                    </td>
                    <td className="p-2 border">
                      {instance.tags?.Name || "N/A"}
                    </td>
                    <td className="p-2 border">{instance.instanceType}</td>
                    <td className="p-2 border">{instance.privateIp || "-"}</td>
                    <td className="p-2 border">{instance.publicIp || "-"}</td>
                    <td className="p-2 border">{instance.region}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="text-center text-gray-500 p-4 border">
                    No instances found for this region
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination Controls */}
      <div className="flex justify-between items-center mt-4">
        <button
          onClick={handlePrev}
          disabled={page === 1}
          className={`px-4 py-2 rounded-lg border ${
            page === 1
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-white hover:bg-gray-100"
          }`}
        >
          Previous
        </button>

        <button
          onClick={handleNext}
          disabled={page >= totalPages}
          className={`px-4 py-2 rounded-lg border ${
            page >= totalPages
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-white hover:bg-gray-100"
          }`}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default InstanceListApp;
