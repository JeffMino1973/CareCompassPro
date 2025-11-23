import logoImage from "@assets/szjie_logo_fixed_1762556001580.png";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <img src={logoImage} alt="SZ-JIE WANG" className="h-12" />
          <a href="/api/login">
            <Button data-testid="button-login">
              <span className="material-icons text-lg mr-2">login</span>
              Log In
            </Button>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-medium text-foreground mb-6">
              Professional Disability Support Administration
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Comprehensive support management for people with disabilities and aged care clients in NSW, Australia. 
              Streamlined NDIS planning, invoicing, and support coordination.
            </p>
            <a href="/api/login">
              <Button size="lg" className="text-base" data-testid="button-get-started">
                <span className="material-icons text-xl mr-2">login</span>
                Get Started
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-medium text-center mb-12">Comprehensive Support Tools</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <span className="material-icons text-2xl text-primary">people</span>
                </div>
                <CardTitle>Client Management</CardTitle>
                <CardDescription>
                  Centralized client profiles with intake forms, support preferences, and contact information
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <span className="material-icons text-2xl text-primary">folder_special</span>
                </div>
                <CardTitle>NDIS Planning</CardTitle>
                <CardDescription>
                  Track NDIS plans, budgets, service agreements, and funding categories
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <span className="material-icons text-2xl text-primary">receipt</span>
                </div>
                <CardTitle>Invoicing</CardTitle>
                <CardDescription>
                  Generate professional invoices with NDIS line items and payment tracking
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <span className="material-icons text-2xl text-primary">event</span>
                </div>
                <CardTitle>Appointments</CardTitle>
                <CardDescription>
                  Schedule and manage support sessions with calendar integration
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <span className="material-icons text-2xl text-primary">folder</span>
                </div>
                <CardTitle>Document Storage</CardTitle>
                <CardDescription>
                  Secure file storage for assessments, consents, and NDIS documentation
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <span className="material-icons text-2xl text-primary">verified_user</span>
                </div>
                <CardTitle>Client Portal</CardTitle>
                <CardDescription>
                  Clients can view their information, invoices, and appointments securely
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-medium mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Access your admin portal or client dashboard with secure authentication
          </p>
          <a href="/api/login">
            <Button size="lg" data-testid="button-login-bottom">
              <span className="material-icons text-xl mr-2">login</span>
              Log In to Your Account
            </Button>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <img src={logoImage} alt="SZ-JIE WANG" className="h-10" />
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} SZ-JIE WANG. Professional disability support services in NSW, Australia.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
