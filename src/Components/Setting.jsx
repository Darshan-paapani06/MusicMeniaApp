import React, { memo } from "react";
import {
  User,
  Bell,
  Shield,
  Moon,
  Globe,
  LogOut,
  ChevronRight,
} from "lucide-react";

function Setting() {
  const settingsSections = [
    {
      title: "Account",
      items: [
        {
          icon: <User size={18} />,
          label: "Edit Profile",
        },
        {
          icon: <Shield size={18} />,
          label: "Privacy & Security",
        },
      ],
    },

    {
      title: "Preferences",
      items: [
        {
          icon: <Bell size={18} />,
          label: "Notifications",
        },
        {
          icon: <Moon size={18} />,
          label: "Appearance",
        },
        {
          icon: <Globe size={18} />,
          label: "Language",
        },
      ],
    },

    {
      title: "Session",
      items: [
        {
          icon: <LogOut size={18} />,
          label: "Logout",
          danger: true,
        },
      ],
    },
  ];

  return (
    <div
      className="
        min - h - screen bg - gray - 50 px - 4 py - 8 "
    >
      {/* Header */}{" "}
      <div
        className="
        max - w - 3 xl mx - auto mb - 8 "
      >
        <h1
          className="
        text - 3 xl md: text - 4 xl font - bold text - gray - 900 "
        >
          Settings{" "}
        </h1>
        <p
          className="
        mt - 2 text - gray - 500 text - sm md: text - base "
        >
          Manage your account preferences and application settings.{" "}
        </p>{" "}
      </div>
      {/* Settings Sections */}{" "}
      <div
        className="
        max - w - 3 xl mx - auto space - y - 6 "
      >
        {settingsSections.map((section) => (
          <div
            key={section.title}
            className="
                bg - white rounded - 2 xl border border - gray - 200 shadow - sm overflow - hidden "
          >
            {/* Section Title */}{" "}
            <div
              className="
                px - 6 py - 4 border - b border - gray - 100 "
            >
              <h2
                className="
                text - lg font - semibold text - gray - 800 "
              >
                {section.title}{" "}
              </h2>{" "}
            </div>
            {/* Items */}{" "}
            <div>
              {" "}
              {section.items.map((item) => (
                <button
                  key={item.label}
                  className={`
                                        w-full
                                        flex
                                        items-center
                                        justify-between
                                        px-6
                                        py-4
                                        transition-all
                                        duration-200
                                        hover:bg-gray-50
                                        border-b
                                        last:border-none
                                        border-gray-100
                                    `}
                >
                  <div
                    className="
                        flex items - center gap - 4 "
                  >
                    <div
                      className={`
                                                p-2
                                                rounded-xl
                                                ${
                                                  item.danger
                                                    ? "bg-red-100 text-red-500"
                                                    : "bg-gray-100 text-gray-700"
                                                }
                                            `}
                    >
                      {item.icon}{" "}
                    </div>
                    <span
                      className={`
                                                text-sm
                                                md:text-base
                                                font-medium
                                                ${
                                                  item.danger
                                                    ? "text-red-500"
                                                    : "text-gray-800"
                                                }
                                            `}
                    >
                      {item.label}{" "}
                    </span>{" "}
                  </div>

                  <ChevronRight size={18} className="text-gray-400" />
                </button>
              ))}{" "}
            </div>{" "}
          </div>
        ))}{" "}
      </div>{" "}
    </div>
  );
}

export default memo(Setting);
