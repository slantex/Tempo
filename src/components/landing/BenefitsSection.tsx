import { TrendingUp, Clock, Shield, Users } from "lucide-react";

const benefits = [
  {
    icon: TrendingUp,
    title: "Increase Revenue",
    description:
      "Never miss a maintenance opportunity with automated reminders and comprehensive tracking.",
    stat: "30% more bookings",
  },
  {
    icon: Clock,
    title: "Save Time",
    description:
      "Streamlined workflows and smart search reduce administrative overhead significantly.",
    stat: "5 hours saved weekly",
  },
  {
    icon: Shield,
    title: "Reduce Liability",
    description:
      "Detailed maintenance records and photo documentation protect your business.",
    stat: "90% fewer disputes",
  },
  {
    icon: Users,
    title: "Improve Customer Trust",
    description:
      "Professional reports and transparent maintenance history build customer confidence.",
    stat: "95% customer satisfaction",
  },
];

export default function BenefitsSection() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold text-gray-900">
            Proven Results for Service Professionals
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join hundreds of service professionals who have transformed their
            business with TrackMint.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div key={index} className="text-center space-y-4">
                <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600">{benefit.description}</p>
                  <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold inline-block">
                    {benefit.stat}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
