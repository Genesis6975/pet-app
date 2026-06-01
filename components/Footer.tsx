export function Footer() {
  return (
    <footer className="bg-secondary border-t border-border mt-12">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg text-foreground mb-4">About PawPal</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              PawPal is dedicated to helping pets find loving homes. We connect adopters with their perfect companions.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Browse Pets</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Adoption Guide</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg text-foreground mb-4">Get in Touch</h3>
            <p className="text-muted-foreground text-sm">
              Email: <a href="mailto:hello@pawpal.com" className="hover:text-primary transition-colors">hello@pawpal.com</a>
            </p>
            <p className="text-muted-foreground text-sm">
              Phone: <a href="tel:+1234567890" className="hover:text-primary transition-colors">(123) 456-7890</a>
            </p>
          </div>
        </div>
        <div className="border-t border-border pt-6 text-center text-muted-foreground text-sm">
          <p>&copy; 2024 PawPal. All rights reserved. Helping pets find forever homes.</p>
        </div>
      </div>
    </footer>
  );
}
