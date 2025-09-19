import {
  Calendar,
  FileText,
  Search,
  Bell,
  Download,
  Camera,
} from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Service Event Logging",
    description:
      "Rich text editor with photo upload capability and timestamp management for detailed service records.",
  },
  {
    icon: Search,
    title: "Smart Search & Filtering",
    description:
      "Comprehensive search system with type-ahead suggestions for equipment and customers.",
  },
  {
    icon: Bell,
    title: "Automated Reminders",
    description:
      "Configurable maintenance intervals with notification preferences to never miss a service.",
  },
  {
    icon: Download,
    title: "Professional Reports",
    description:
      "One-click export functionality for generating PDF reports or CSV data exports.",
  },
  {
    icon: Calendar,
    title: "Maintenance Tracking",
    description:
      "Complete equipment maintenance history with status indicators and timeline views.",
  },
  {
    icon: Camera,
    title: "Photo Documentation",
    description:
      "Upload and organize photos for each service event to maintain visual records.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold text-gray-900">
            Everything You Need to Manage Equipment
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            TrackMint provides all the tools service professionals need to
            track, maintain, and report on customer equipment efficiently.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
