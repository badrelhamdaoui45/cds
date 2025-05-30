import Link from 'next/link';
import { Facebook, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-card text-card-foreground border-t mt-auto">
      <div className="container mx-auto px-4 py-8 text-center">
        <div className="mb-4">
          <p className="text-sm text-muted-foreground">
            Association THE BIKE BROTHERS &copy; {currentYear}
          </p>
          <p className="text-xs text-muted-foreground">
            SIREN: 752 479 907 | Registered Address: 32 RUE DES DEPORTES, 49430 Durtal
          </p>
        </div>
        <div className="flex justify-center space-x-4 mb-4">
          <Link href="#" aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-colors">
            <Facebook className="h-6 w-6" />
          </Link>
          <Link href="#" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors">
            <Instagram className="h-6 w-6" />
          </Link>
          <Link href="#" aria-label="YouTube" className="text-muted-foreground hover:text-primary transition-colors">
            <Youtube className="h-6 w-6" />
          </Link>
        </div>
        <p className="text-xs text-muted-foreground">
          Website developed with passion for the community.
        </p>
         <p className="text-xs text-muted-foreground mt-2">
          <Link href="/admin/social-media-tool" className="hover:text-primary">Admin Tools</Link>
        </p>
      </div>
    </footer>
  );
}
