"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  Settings,
  LogOut,
  ChevronDown,
  Menu,
  X,
  Building,
} from "lucide-react";
import Link from "next/link";

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  href?: string;
  submenu?: MenuItem[];
}

const menuItems: MenuItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: <LayoutDashboard className="w-5 h-5" />,
    href: "/dashboard",
  },
  {
    id: "specialists",
    label: "Specialists",
    icon: <Users className="w-5 h-5" />,
    href: "/dashboard/specialists",
  },
  {
    id: "departments",
    label: "Departments",
    icon: <Building className="w-5 h-5" />,
    href: "/dashboard/department",
  },
  {
    id: "doctors",
    label: "Doctors",
    icon: <Users className="w-5 h-5" />,
    href: "/dashboard/doctors",
    submenu: [
      {
        id: "all-doctors",
        label: "All Doctors",
        icon: <Users className="w-4 h-4" />,
        href: "/dashboard/doctors",
      },
      {
        id: "add-doctor",
        label: "Add Doctor",
        icon: <Users className="w-4 h-4" />,
        href: "/dashboard/doctors/add",
      },
    ],
  },
  {
    id: "patients",
    label: "Patients",
    icon: <Users className="w-5 h-5" />,
    href: "/dashboard/patients",
    submenu: [
      {
        id: "all-patients",
        label: "All Patients",
        icon: <Users className="w-4 h-4" />,
        href: "/dashboard/patients",
      },
      {
        id: "add-patient",
        label: "Add Patient",
        icon: <Users className="w-4 h-4" />,
        href: "/dashboard/patients/new",
      },
    ],
  },
  {
    id: "appointments",
    label: "Appointments",
    icon: <Calendar className="w-5 h-5" />,
    href: "/dashboard/appointments",
  },
  {
    id: "reports",
    label: "Reports",
    icon: <FileText className="w-5 h-5" />,
    href: "/dashboard/reports",
  },
  {
    id: "settings",
    label: "Settings",
    icon: <Settings className="w-5 h-5" />,
    href: "/dashboard/settings",
  },
];

export default function SideBar() {
  const [isOpen, setIsOpen] = useState(true);
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);
  const [activeMenu, setActiveMenu] = useState("dashboard");

  const toggleMenu = (menuId: string) => {
    setExpandedMenus((prev) =>
      prev.includes(menuId)
        ? prev.filter((id) => id !== menuId)
        : [...prev, menuId]
    );
  };

  const handleMenuClick = (menuId: string) => {
    setActiveMenu(menuId);
  };

  const renderMenuItems = (items: MenuItem[], isSubmenu = false) => {
    return items.map((item) => (
      <div key={item.id}>
        {item.submenu ? (
          <>
            <button
              onClick={() => toggleMenu(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 ${
                expandedMenus.includes(item.id)
                  ? "bg-blue-600 dark:bg-blue-700 text-white"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              <div className="flex items-center gap-3">
                {item.icon}
                {isOpen && <span className="text-sm font-medium">{item.label}</span>}
              </div>
              {isOpen && (
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    expandedMenus.includes(item.id) ? "rotate-180" : ""
                  }`}
                />
              )}
            </button>
            {expandedMenus.includes(item.id) && isOpen && (
              <div className="ml-4 mt-2 space-y-1 border-l-2 border-gray-300 dark:border-gray-700 pl-0">
                {renderMenuItems(item.submenu, true)}
              </div>
            )}
          </>
        ) : (
          <Link href={item.href || "#"}>
            <button
              onClick={() => handleMenuClick(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                activeMenu === item.id
                  ? "bg-blue-600 dark:bg-blue-700 text-white"
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              } ${isSubmenu ? "text-sm" : ""}`}
            >
              {item.icon}
              {isOpen && <span className="text-sm font-medium">{item.label}</span>}
            </button>
          </Link>
        )}
      </div>
    ));
  };

  return (
    <div className="flex">
      {/* Sidebar */}
      <div
        className={`fixed lg:relative top-16 lg:top-0 left-0 h-[calc(100vh-4rem)] lg:h-screen bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transition-all duration-300 ease-in-out z-40 ${
          isOpen ? "w-64" : "w-20"
        }`}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
          {isOpen && (
            <h2 className="text-lg font-bold text-gray-800 dark:text-white">
              Menu
            </h2>
          )}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle sidebar"
          >
            {isOpen ? (
              <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            ) : (
              <Menu className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            )}
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="p-4 space-y-2 overflow-y-auto h-[calc(100%-120px)] scrollbar-hide">
          {renderMenuItems(menuItems)}
        </nav>

        {/* Sidebar Footer */}
        <div className="absolute bottom-0 w-full p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-red-50 dark:hover:bg-red-900 hover:text-red-600 dark:hover:text-red-400 transition-colors">
            <LogOut className="w-5 h-5" />
            {isOpen && <span className="text-sm font-medium">Logout</span>}
          </button>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <button
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 lg:hidden z-30"
        />
      )}
    </div>
  );
}
