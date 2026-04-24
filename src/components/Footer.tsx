import { withBase } from "@/lib/utils";
import gistraLogo from "../../assets/brand/gistra_logo.png";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <img src={gistraLogo.src} alt="Gistra logo" className="h-8 w-8 object-contain" />
              <span className="font-bold text-xl bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                Gistra
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Gistra is your private, local-first knowledge inbox for saving links,
              organizing insights with AI, and finding what matters later.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={withBase("/features")}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href={withBase("/faq")}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={withBase("/privacy")}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href={withBase("/eula")}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  End User License Agreement
                </a>
              </li>
              <li>
                <a
                  href={withBase("/data-security")}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Data Security
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Gistra. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href={withBase("/privacy")}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href={withBase("/eula")}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              EULA
            </a>
            <a
              href={withBase("/data-security")}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Data Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
