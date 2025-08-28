import Link from 'next/link';
import { Facebook, Twitter, Instagram } from 'lucide-react';
import { Logo } from '@/components/icons';

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Logo className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">Nayaawas Connect</span>
            </Link>
            <p className="text-muted-foreground">
              Find your next home in Nepal with ease.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Instagram className="h-5 w-5" />
              </Link>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/properties" className="text-muted-foreground hover:text-primary">All Properties</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">About Us</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Contact</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">For Renters</h3>
            <ul className="space-y-2">
              <li><Link href="/login" className="text-muted-foreground hover:text-primary">Login</Link></li>
              <li><Link href="/signup" className="text-muted-foreground hover:text-primary">Create Account</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Search Tips</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">For Owners</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-muted-foreground hover:text-primary">List your property</Link></li>
              <li><Link href="/login" className="text-muted-foreground hover:text-primary">Seller Dashboard</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Pricing</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-4 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Nayaawas Connect. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
