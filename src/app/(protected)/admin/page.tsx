"use client";
import { STATUS_COLORS, TRANSLATED_STATUS } from "@/lib/contants";
import { IComplaint } from "@/types/complaint";
import { AlertCircle, Calendar, Filter, MapPin, Search } from "lucide-react";
import { useState } from "react";

const Page = () => {
    const [filter, setFilter] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");

    const filteredComplaints = [].filter((c: IComplaint) => {
        const matchesFilter = filter === "All" || c.status === filter;
        const matchesSearch =
            c.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
            c.userId.toLowerCase().includes(searchTerm.toLowerCase()) ||
            c._id.toString().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });
    const complaints = filteredComplaints as IComplaint[];

    const handleStatusChange = (id: string, newStatus: string) => {
        console.log(id, newStatus);
    };

    return (
        <div className="min-h-screen bg-gray-100 p-4 md:p-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-secondary">
                            অ্যাডমিন ড্যাশবোর্ড
                        </h1>
                        <p className="text-gray-600">
                            সকল অভিযোগ পর্যবেক্ষণ এবং আপডেট করুন
                        </p>
                    </div>

                    <div className="flex gap-4">
                        <div className="bg-white p-4 rounded-lg shadow-sm flex flex-col items-center min-w-[120px]">
                            <span className="text-2xl font-bold text-primary">
                                {complaints.length}
                            </span>
                            <span className="text-xs text-gray-500">
                                মোট অভিযোগ
                            </span>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow-sm flex flex-col items-center min-w-[120px]">
                            <span className="text-2xl font-bold text-yellow-600">
                                {
                                    complaints.filter(
                                        (c) => c.status === "Pending"
                                    ).length
                                }
                            </span>
                            <span className="text-xs text-gray-500">
                                অপেক্ষমান
                            </span>
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="bg-white p-4 rounded-lg shadow-sm mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="relative w-full md:w-96">
                        <Search
                            className="absolute left-3 top-3 text-gray-400"
                            size={18}
                        />
                        <input
                            type="text"
                            placeholder="আইডি বা নাম দিয়ে খুঁজুন..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>
                    <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                        <Filter size={18} className="text-gray-500" />
                        {["All", "Pending", "In Progress", "Solved"].map(
                            (status) => (
                                <button
                                    key={status}
                                    onClick={() => setFilter(status)}
                                    className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition ${
                                        filter === status
                                            ? "bg-secondary text-white"
                                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                    }`}
                                >
                                    {status === "All"
                                        ? "সব"
                                        : TRANSLATED_STATUS[status] || status}
                                </button>
                            )
                        )}
                    </div>
                </div>

                {/* Complaints List */}
                <div className="grid gap-6">
                    {filteredComplaints.length === 0 ? (
                        <div className="bg-white p-12 text-center rounded-lg shadow-sm text-gray-500">
                            কোন অভিযোগ পাওয়া যায়নি।
                        </div>
                    ) : (
                        filteredComplaints.map((complaint: IComplaint) => (
                            <div
                                key={complaint._id}
                                className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200"
                            >
                                <div className="p-6">
                                    <div className="flex flex-col md:flex-row justify-between md:items-start gap-4 mb-4">
                                        <div>
                                            <div className="flex items-center gap-3 mb-1">
                                                <span className="text-xs font-mono bg-gray-100 px-2 py-0.5 rounded text-gray-600">
                                                    ID: {complaint._id}
                                                </span>
                                                <span className="text-xs text-gray-500 flex items-center gap-1">
                                                    <Calendar size={12} />{" "}
                                                    {complaint.createdAt}
                                                </span>
                                            </div>
                                            <h3 className="text-xl font-bold text-gray-800">
                                                {complaint.category}
                                            </h3>
                                            <p className="text-sm text-emerald-700 font-medium mt-1">
                                                {complaint.userId}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <select
                                                value={complaint.status}
                                                onChange={(e) =>
                                                    handleStatusChange(
                                                        complaint._id,
                                                        e.target.value
                                                    )
                                                }
                                                className={`px-3 py-1.5 rounded-md text-sm font-bold border-2 cursor-pointer outline-none ${
                                                    STATUS_COLORS[
                                                        complaint.status
                                                    ]
                                                }`}
                                            >
                                                {Object.keys(STATUS_COLORS).map(
                                                    (s) => (
                                                        <option
                                                            key={s}
                                                            value={s}
                                                        >
                                                            {
                                                                TRANSLATED_STATUS[
                                                                    s
                                                                ]
                                                            }
                                                        </option>
                                                    )
                                                )}
                                            </select>
                                        </div>
                                    </div>

                                    <p className="text-gray-600 bg-gray-50 p-4 rounded-md mb-4">
                                        {complaint.description}
                                    </p>

                                    <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500">
                                        <div className="flex items-center gap-2">
                                            <MapPin
                                                size={16}
                                                className="text-red-500"
                                            />
                                            <span>{complaint.location}</span>
                                        </div>
                                        {complaint.imageUrl && (
                                            <div className="flex items-center gap-2 text-blue-600 cursor-pointer">
                                                <AlertCircle size={16} />
                                                <span className="underline">
                                                    ছবি দেখুন
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default Page;
