"use client";

import { useEffect, useState } from "react";

interface Event {
	id: number;
	title: string;
	thumbnail: string;
	event_date: string;
	start_time: string;
	end_time: string;
	event_type: string;
	mode_of_event: string;
	registration_type: string;
	city: string;
	state: string;
	slots_left: number;
}

interface Filters {
	event_type: string;
	mode_of_event: string;
	city: string;
	state: string;
	title: string;
	registration_type: string;
	who_can_register: string;
	start_date: string;
	end_date: string;
	my_events: boolean;
	my_events_status: string;
	schedule: string;
	q: string;
	brand_id: string;
	per_page: string;
	sort: string;
	page: string;
	id: string;
}

const defaultFilters: Filters = {
	event_type: "",
	mode_of_event: "",
	city: "",
	state: "",
	title: "",
	registration_type: "",
	who_can_register: "public_users_bob_members",
	start_date: "",
	end_date: "",
	my_events: false,
	my_events_status: "",
	schedule: "",
	q: "",
	brand_id: "",
	per_page: "100",
	sort: "newest",
	page: "1",
	id: "",
};

function buildQueryString(filters: Filters): string {
	const params = new URLSearchParams();
	for (const [key, value] of Object.entries(filters)) {
		if (value === "" || value === false) continue;
		params.set(key, String(value));
	}
	return params.toString();
}

const inputClass = "w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500";

export default function BobEventsPage() {
	const [events, setEvents] = useState<Event[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [filters, setFilters] = useState<Filters>(defaultFilters);
	const [applied, setApplied] = useState<Filters>(defaultFilters);
	const [filtersExpanded, setFiltersExpanded] = useState(false);

	useEffect(() => {
		// Ignore a slow response that arrives after the filters have changed again.
		let cancelled = false;

		async function loadEvents() {
			try {
				const res = await fetch(`/api/bob/events?${buildQueryString(applied)}`);
				const data = await res.json();
				if (cancelled) return;
				if (data.status === "success") {
					setEvents(data.data?.data ?? []);
				} else {
					setError(data.message || "Failed to fetch events.");
				}
			} catch {
				if (!cancelled) setError("Network error. Please check your connection.");
			} finally {
				if (!cancelled) setLoading(false);
			}
		}

		loadEvents();
		return () => {
			cancelled = true;
		};
	}, [applied]);

	const applyFilters = (next: Filters) => {
		setLoading(true);
		setError(null);
		setApplied({ ...next });
	};

	const handleApply = () => applyFilters(filters);

	const handleReset = () => {
		setFilters(defaultFilters);
		applyFilters(defaultFilters);
	};

	const set = (key: keyof Filters, value: string | boolean) =>
		setFilters((prev) => ({ ...prev, [key]: value }));

	const renderEventsList = () => {
		if (loading) {
			return (
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
					{Array.from({ length: 6 }, (_, i) => (
						<div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm">
							<div className="bg-gray-100 h-44 animate-pulse" />
							<div className="p-4 space-y-3">
								<div className="h-3 bg-gray-100 rounded-full animate-pulse w-1/3" />
								<div className="h-4 bg-gray-100 rounded-full animate-pulse w-3/4" />
								<div className="h-3 bg-gray-100 rounded-full animate-pulse w-1/2" />
							</div>
						</div>
					))}
				</div>
			);
		}

		if (error) {
			return (
				<div className="text-center py-16">
					<p className="text-red-500">{error}</p>
				</div>
			);
		}

		if (events.length === 0) {
			return (
				<div className="text-center py-16">
					<p className="text-gray-500">No events found for the selected filters.</p>
				</div>
			);
		}

		return (
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
				{events.map((event) => (
					<div key={event.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col">
						{event.thumbnail && (
							// eslint-disable-next-line @next/next/no-img-element
							<img src={event.thumbnail} alt={event.title} className="w-full h-44 object-cover" />
						)}
						<div className="p-4 flex flex-col flex-1">
							<div className="flex items-center gap-2 mb-2">
								{event.event_type && (
									<span className="text-xs font-medium px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 capitalize">
										{event.event_type}
									</span>
								)}
								{event.mode_of_event && (
									<span className="text-xs font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 capitalize">
										{event.mode_of_event}
									</span>
								)}
								{event.registration_type && (
									<span className={`text-xs font-medium px-2 py-0.5 rounded-full capitalize ${event.registration_type === "free" ? "bg-green-50 text-green-600" : "bg-yellow-50 text-yellow-600"}`}>
										{event.registration_type}
									</span>
								)}
							</div>
							<h3 className="text-base font-semibold text-gray-900 mb-1 line-clamp-2">{event.title}</h3>
							{event.event_date && (
								<p className="text-sm text-gray-500 mb-1">
									{event.event_date}
									{event.start_time && ` · ${event.start_time}`}
									{event.end_time && ` – ${event.end_time}`}
								</p>
							)}
							{(event.city || event.state) && (
								<p className="text-xs text-gray-400">
									{[event.city, event.state].filter(Boolean).join(", ")}
								</p>
							)}
							<p className="text-xs text-gray-400 mt-auto pt-3">
								{event.slots_left} slot{event.slots_left === 1 ? "" : "s"} left
							</p>
						</div>
					</div>
				))}
			</div>
		);
	};

	return (
		<div className="min-h-screen py-8">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="mb-8">
					<h1 className="text-3xl font-bold text-gray-900 mb-1">Events</h1>
					<p className="text-gray-500 text-sm">Browse and filter upcoming events</p>
				</div>

				{/* Filters */}
				<div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8">
					<div className="flex items-center justify-between mb-4">
						<h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Filters</h2>
						<button
							onClick={() => setFiltersExpanded((prev) => !prev)}
							className="text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1 transition-colors"
						>
							{filtersExpanded ? "Show Less" : "Show More"}
							<svg
								className={`w-3.5 h-3.5 transition-transform ${filtersExpanded ? "rotate-180" : ""}`}
								fill="none"
								stroke="currentColor"
								strokeWidth={2}
								viewBox="0 0 24 24"
							>
								<path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
							</svg>
						</button>
					</div>

					{/* First row — always visible */}
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
						<label className="block">
							<span className="block text-xs font-medium text-gray-600 mb-1">Search (q)</span>
							<input type="text" value={filters.q} onChange={(e) => set("q", e.target.value)} placeholder="Keywords..." className={inputClass} />
						</label>
						<label className="block">
							<span className="block text-xs font-medium text-gray-600 mb-1">Event Type</span>
							<select value={filters.event_type} onChange={(e) => set("event_type", e.target.value)} className={inputClass}>
								<option value="">All</option>
								<option value="connect">Connect</option>
								<option value="elevate">Elevate</option>
							</select>
						</label>
						<label className="block">
							<span className="block text-xs font-medium text-gray-600 mb-1">Mode</span>
							<select value={filters.mode_of_event} onChange={(e) => set("mode_of_event", e.target.value)} className={inputClass}>
								<option value="">All</option>
								<option value="online">Online</option>
								<option value="offline">Offline</option>
							</select>
						</label>
						<label className="block">
							<span className="block text-xs font-medium text-gray-600 mb-1">Schedule</span>
							<select value={filters.schedule} onChange={(e) => set("schedule", e.target.value)} className={inputClass}>
								<option value="">Any time</option>
								<option value="today">Today</option>
								<option value="tomorrow">Tomorrow</option>
								<option value="this_week">This Week</option>
								<option value="this_month">This Month</option>
								<option value="custom">Custom</option>
							</select>
						</label>
					</div>

					{/* Expanded filters */}
					{filtersExpanded && (
						<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-4">
							<label className="block">
								<span className="block text-xs font-medium text-gray-600 mb-1">Title</span>
								<input type="text" value={filters.title} onChange={(e) => set("title", e.target.value)} placeholder="Event title..." className={inputClass} />
							</label>
							<label className="block">
								<span className="block text-xs font-medium text-gray-600 mb-1">Registration</span>
								<select value={filters.registration_type} onChange={(e) => set("registration_type", e.target.value)} className={inputClass}>
									<option value="">All</option>
									<option value="free">Free</option>
									<option value="paid">Paid</option>
								</select>
							</label>
							<label className="block">
								<span className="block text-xs font-medium text-gray-600 mb-1">Who Can Register</span>
								<select value={filters.who_can_register} onChange={(e) => set("who_can_register", e.target.value)} className={inputClass}>
									<option value="">All</option>
									<option value="only_bob_member">Only BOB Member</option>
									<option value="public_users_bob_members">Public + BOB Members</option>
								</select>
							</label>
							<label className="block">
								<span className="block text-xs font-medium text-gray-600 mb-1">Sort</span>
								<select value={filters.sort} onChange={(e) => set("sort", e.target.value)} className={inputClass}>
									<option value="newest">Newest</option>
								</select>
							</label>
							<label className="block">
								<span className="block text-xs font-medium text-gray-600 mb-1">City</span>
								<input type="text" value={filters.city} onChange={(e) => set("city", e.target.value)} placeholder="e.g. Delhi" className={inputClass} />
							</label>
							<label className="block">
								<span className="block text-xs font-medium text-gray-600 mb-1">State</span>
								<input type="text" value={filters.state} onChange={(e) => set("state", e.target.value)} placeholder="e.g. Delhi" className={inputClass} />
							</label>
							<label className="block">
								<span className="block text-xs font-medium text-gray-600 mb-1">Start Date</span>
								<input type="date" value={filters.start_date} onChange={(e) => set("start_date", e.target.value)} className={inputClass} />
							</label>
							<label className="block">
								<span className="block text-xs font-medium text-gray-600 mb-1">End Date</span>
								<input type="date" value={filters.end_date} onChange={(e) => set("end_date", e.target.value)} className={inputClass} />
							</label>
							<label className="block">
								<span className="block text-xs font-medium text-gray-600 mb-1">My Events Status</span>
								<select value={filters.my_events_status} onChange={(e) => set("my_events_status", e.target.value)} className={inputClass}>
									<option value="">All</option>
									<option value="draft">Draft</option>
									<option value="approved">Approved</option>
									<option value="submitted">Submitted</option>
									<option value="rejected">Rejected</option>
								</select>
							</label>
							<label className="block">
								<span className="block text-xs font-medium text-gray-600 mb-1">Brand ID</span>
								<input type="number" value={filters.brand_id} onChange={(e) => set("brand_id", e.target.value)} placeholder="e.g. 98" className={inputClass} />
							</label>
							<label className="block">
								<span className="block text-xs font-medium text-gray-600 mb-1">Event ID</span>
								<input type="number" value={filters.id} onChange={(e) => set("id", e.target.value)} placeholder="e.g. 46" className={inputClass} />
							</label>
							<label className="block">
								<span className="block text-xs font-medium text-gray-600 mb-1">Per Page</span>
								<input type="number" value={filters.per_page} onChange={(e) => set("per_page", e.target.value)} min="1" max="100" className={inputClass} />
							</label>
							<div className="flex items-end">
								<label className="flex items-center gap-2 pb-2 cursor-pointer">
									<input
										type="checkbox"
										checked={filters.my_events}
										onChange={(e) => set("my_events", e.target.checked)}
										className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
									/>
									<span className="text-sm text-gray-700">My Events only</span>
								</label>
							</div>
						</div>
					)}

					<div className="mt-5 flex gap-3">
						<button
							onClick={handleApply}
							className="px-5 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
						>
							Apply Filters
						</button>
						<button
							onClick={handleReset}
							className="px-5 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
						>
							Reset
						</button>
					</div>
				</div>

				{renderEventsList()}
			</div>
		</div>
	);
}
