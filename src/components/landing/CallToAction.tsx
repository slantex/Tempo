import { ArrowRight, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function CallToAction() {
  return (
    <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-indigo-700">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold text-white">
            Ready to Transform Your Service Business?
          </h2>
          <p className="text-xl text-blue-100 leading-relaxed">
            Join thousands of service professionals who trust TrackMint to
            manage their equipment maintenance and grow their business.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 my-12">
          <div className="flex items-center justify-center space-x-3 text-white">
            <CheckCircle className="h-6 w-6 text-green-300" />
            <span className="font-medium">14-day free trial</span>
          </div>
          <div className="flex items-center justify-center space-x-3 text-white">
            <CheckCircle className="h-6 w-6 text-green-300" />
            <span className="font-medium">No credit card required</span>
          </div>
          <div className="flex items-center justify-center space-x-3 text-white">
            <CheckCircle className="h-6 w-6 text-green-300" />
            <span className="font-medium">Cancel anytime</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/auth/signup"
            className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2"
          >
            <span>Start Your Free Trial</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            href="/contact"
            className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors text-center"
          >
            Talk to Sales
          </Link>
        </div>

        <p className="text-blue-100 text-sm">
          Questions? Contact our team at{" "}
          <a
            href="mailto:support@trackmint.com"
            className="text-white underline hover:no-underline"
          >
            support@trackmint.com
          </a>
        </p>
      </div>
    </section>
  );
}
