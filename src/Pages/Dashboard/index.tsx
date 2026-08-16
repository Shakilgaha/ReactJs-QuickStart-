import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../Store/hooks";
import { setHeaderTitle } from "../../Store/Slices/ThemeSlice";
import { increment, decrement } from "../../Store/Slices/ExampleSlice";
import { PeopleRounded, AttachMoneyRounded, HotelRounded, TrendingUpRounded, AddRounded, RemoveRounded } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { ROUTES } from "../../Constants";

const Dashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { counter, items } = useAppSelector((state) => state.example);
  const { theme } = useAppSelector((state) => state.theme);

  useEffect(() => {
    dispatch(setHeaderTitle("Dashboard Overview"));
  }, [dispatch]);

  const stats = [
    { label: "Total Bookings", value: "128", change: "+14%", icon: <HotelRounded className="text-primary-600 dark:text-primary-400" /> },
    { label: "Monthly Revenue", value: "₹2,45,000", change: "+22%", icon: <AttachMoneyRounded className="text-emerald-600 dark:text-emerald-400" /> },
    { label: "Active Tenants", value: "96", change: "+8%", icon: <PeopleRounded className="text-cyan-600 dark:text-cyan-400" /> },
    { label: "Occupancy Rate", value: "92%", change: "+5%", icon: <TrendingUpRounded className="text-indigo-600 dark:text-indigo-400" /> },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Hero Banner */}
      <div className="card bg-gradient-to-r from-[var(--color-primary-600)] to-[var(--color-secondary-600)] text-white border-0 shadow-lg p-8 relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Welcome back, {user?.name || "Owner"}! 👋
          </h2>
          <p className="mt-2 text-white/90 max-w-xl text-sm sm:text-base">
            This is your production-ready boilerplate with pre-configured Redux Store, React Query, dynamic CSS Variables, and Tailwind CSS.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to={ROUTES.EXAMPLES} className="btn bg-white text-[var(--color-primary-700)] font-semibold hover:bg-slate-100 shadow-sm">
              Explore CRUD & UI Demo
            </Link>
            <Link to={ROUTES.PROFILE} className="btn border border-white/40 text-white hover:bg-white/10">
              View Profile
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="card flex items-center justify-between p-5 hover:shadow-md transition-shadow">
            <div>
              <p className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">{stat.label}</p>
              <h3 className="text-2xl font-bold text-[var(--text-main)] mt-1">{stat.value}</h3>
              <span className="inline-block mt-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {stat.change} vs last month
              </span>
            </div>
            <div className="p-3 rounded-xl bg-[var(--color-neutral-100)] dark:bg-[var(--color-neutral-800)] text-2xl">
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Redux State Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Counter Example */}
        <div className="card space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-bold text-[var(--text-main)]">Redux Store State Example</h4>
            <span className="badge badge-primary">Redux Toolkit</span>
          </div>
          <p className="text-sm text-[var(--text-muted)]">
            Demonstrating global state dispatching and selector subscriptions.
          </p>
          <div className="flex items-center gap-4 pt-2">
            <button
              onClick={() => dispatch(decrement())}
              className="btn btn-outline p-2.5 rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30"
              title="Decrement"
            >
              <RemoveRounded />
            </button>
            <span className="text-3xl font-extrabold text-[var(--color-primary-600)] px-4">
              {counter}
            </span>
            <button
              onClick={() => dispatch(increment())}
              className="btn btn-outline p-2.5 rounded-xl text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/30"
              title="Increment"
            >
              <AddRounded />
            </button>
          </div>
        </div>

        {/* CSS Theme Showcase */}
        <div className="card space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-bold text-[var(--text-main)]">Theme & CSS System</h4>
            <span className="badge badge-success">Tailwind + CSS Variables</span>
          </div>
          <p className="text-sm text-[var(--text-muted)]">
            Active Theme Mode: <strong className="uppercase text-[var(--color-primary-600)]">{theme}</strong>
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <span className="px-3 py-1.5 rounded-md text-xs font-semibold bg-[var(--color-primary-500)] text-white">
              Primary 500
            </span>
            <span className="px-3 py-1.5 rounded-md text-xs font-semibold bg-[var(--color-secondary-500)] text-white">
              Secondary 500
            </span>
            <span className="px-3 py-1.5 rounded-md text-xs font-semibold bg-[var(--color-success-500)] text-white">
              Success 500
            </span>
            <span className="px-3 py-1.5 rounded-md text-xs font-semibold bg-[var(--color-danger-500)] text-white">
              Danger 500
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
