import Link from "next/link";
import { Shield, Github, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-gray-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-violet-600">
                <Shield className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold">Sentinel</span>
            </Link>
            <p className="text-gray-400 text-sm max-w-md">
              Real-time smart contract webhook ingestion and intelligent settlement
              alerting for modern DeFi and on-chain applications.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/dashboard" className="hover:text-cyan-400 transition">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/docs" className="hover:text-cyan-400 transition">
                  Documentation
                </Link>
              </li>
              <li>
                <a href="#features" className="hover:text-cyan-400 transition">
                  Features
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Connect</h4>
            <div className="flex gap-3">
              <a
                href="https://github.com/teamalethia17-max/smart-contract-webhook-alerter"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Sentinel. Built for the open web.
          </p>
          <p className="text-xs text-gray-500">
            Open source · MIT License
          </p>
        </div>
      </div>
    </footer>
  );
}
