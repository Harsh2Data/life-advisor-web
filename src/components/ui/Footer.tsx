import Link from "next/link";
import { Shield, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 font-bold text-xl text-white mb-4">
              <Shield className="w-6 h-6 text-sky-400" />
              <span>LifeAdvisor Careers</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Empowering individuals to build meaningful careers that protect families and create lasting financial security.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/#features" className="hover:text-sky-400 transition-colors">Career Benefits</Link></li>
              <li><Link href="/#how-it-works" className="hover:text-sky-400 transition-colors">How It Works</Link></li>
              <li><Link href="/test" className="hover:text-sky-400 transition-colors">Suitability Test</Link></li>
              <li><Link href="/apply" className="hover:text-sky-400 transition-colors">Apply Now</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sky-400" />
                <span>+91 XXXXX XXXXX</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-400" />
                <span>careers@lifeadvisors.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} LifeAdvisor Careers. All rights reserved.</p>
          <p>Your data is protected under our Privacy Policy.</p>
        </div>
      </div>
    </footer>
  );
}
