
import Socials from "./Socials";

export default function Footer() {
  return (
    <footer className="bg-[#171717] py-12 border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between">
          <Socials />

          <div className="text-white/60 text-sm text-center">
            Copyright © {new Date().getFullYear()} MH. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
