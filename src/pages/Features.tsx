import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Brain,
  Zap,
  Users,
  Mic2,
  Shield,
  Globe,
  Clock,
  BarChart,
} from "lucide-react";
import RippleGrid from "../components/ui/RippleGrid.jsx";
import {  Menu } from "lucide-react"
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "../components/ui/navigation-menu"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"


const Features = () => {
  return (
    <div className="min-h-screen bg-gradient-background">



      {/* Navigation */}
  <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-glass border-b border-YS-text/10">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
            <Mic2 className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-YS-text">YSAI</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center justify-center">
          <NavigationMenu>
            <NavigationMenuList className="space-x-4 flex items-center">
              <NavigationMenuItem>
                <NavigationMenuLink
                  href="/"
                  className="text-YS-text-muted hover:text-YS-blue transition-colors mr-4"
                >
                  Home
                </NavigationMenuLink>
                <NavigationMenuLink
                  href="/features"
                  className="text-YS-text-muted hover:text-YS-blue transition-colors"
                >
                  Features
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink href="/about" className="text-YS-text-muted hover:text-YS-blue transition-colors">
                  About
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink
                  href="/testimonials"
                  className="text-YS-text-muted hover:text-YS-blue transition-colors"
                >
                  Testimonials
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Button variant="hero" size="sm">
                  Get Started
                </Button>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-5 h-5 text-YS-text" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-64">
              <div className="flex flex-col gap-4 mt-8">
                <a
                  href="/features"
                  className="text-YS-text-muted hover:text-YS-blue transition-colors"
                >
                  Features
                </a>
                <a
                  href="/about"
                  className="text-YS-text-muted hover:text-YS-blue transition-colors"
                >
                  About
                </a>
                <a
                  href="/testimonials"
                  className="text-YS-text-muted hover:text-YS-blue transition-colors"
                >
                  Testimonials
                </a>
                <Button variant="hero" size="sm" className="w-full">
                  Get Started
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>











      <div
        style={{ position: "relative", height: "500px", overflow: "hidden" }}
      >
        <RippleGrid
          enableRainbow={false}
          gridColor="#ffffff"
          rippleIntensity={0.05}
          gridSize={10}
          gridThickness={15}
          mouseInteraction={true}
          mouseInteractionRadius={1.2}
          opacity={0.8}
        />
        {/* Hero Section */}
        <section
          className="pt-32 pb-16 px-6"
          style={{
            position: "absolute",
            top: 20,
            left: 0,
            right: 0,
            bottom: 0,
          }}
        >
          <div className="container mx-auto max-w-4xl text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
              Powerful <span className="text-gradient-primary">Features</span>
            </h1>
            <p
              className="text-xl text-YS-text-muted max-w-2xl mx-auto animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              Discover everything YSAI offers to transform your customer
              engagement with intelligent voice technology.
            </p>
          </div>
        </section>
      </div>

      {/* Main Features Grid */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Brain,
                title: "Advanced NLP",
                description:
                  "State-of-the-art natural language processing that understands context, intent, and emotion in real-time conversations.",
                features: [
                  "Context awareness",
                  "Intent recognition",
                  "Emotion detection",
                  "Multi-turn conversations",
                ],
              },
              {
                icon: Zap,
                title: "Real-time Processing",
                description:
                  "Lightning-fast voice recognition and response generation with sub-50ms latency for seamless user experiences.",
                features: [
                  "50ms response time",
                  "Real-time streaming",
                  "Instant feedback",
                  "Live transcription",
                ],
              },
              {
                icon: Users,
                title: "Multi-user Support",
                description:
                  "Handle thousands of simultaneous conversations with intelligent routing and personalized responses.",
                features: [
                  "Concurrent sessions",
                  "User personalization",
                  "Smart routing",
                  "Load balancing",
                ],
              },
              {
                icon: Shield,
                title: "Enterprise Security",
                description:
                  "Bank-grade security with end-to-end encryption, compliance certifications, and data protection.",
                features: [
                  "End-to-end encryption",
                  "GDPR compliant",
                  "SOC 2 certified",
                  "Data residency options",
                ],
              },
              {
                icon: Globe,
                title: "Global Reach",
                description:
                  "Support for 50+ languages and dialects with localized voice models and cultural adaptations.",
                features: [
                  "50+ languages",
                  "Regional dialects",
                  "Cultural adaptation",
                  "Local voice models",
                ],
              },
              {
                icon: BarChart,
                title: "Analytics & Insights",
                description:
                  "Comprehensive analytics dashboard with conversation insights, performance metrics, and optimization suggestions.",
                features: [
                  "Real-time analytics",
                  "Conversation insights",
                  "Performance metrics",
                  "A/B testing",
                ],
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="backdrop-blur-glass border-YS-text/10 hover:border-YS-blue/30 transition-all duration-300 group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-YS-text mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-YS-text-muted leading-relaxed mb-4">
                    {feature.description}
                  </p>
                  <ul className="space-y-2">
                    {feature.features.map((item, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <div className="w-4 h-4 bg-gradient-primary rounded-full flex items-center justify-center">
                          <span className="text-white text-xs">✓</span>
                        </div>
                        <span className="text-YS-text-muted text-sm">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-16 px-6 bg-YS-dark-lighter/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-YS-text">
              Easy <span className="text-gradient-primary">Integration</span>
            </h2>
            <p className="text-lg text-YS-text-muted max-w-2xl mx-auto">
              Get started in minutes with our simple APIs and comprehensive
              documentation.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Clock,
                title: "Quick Setup",
                description:
                  "Get started in under 5 minutes with our simple API integration.",
              },
              {
                icon: Shield,
                title: "Secure by Default",
                description:
                  "Built-in security features protect your data and conversations.",
              },
              {
                icon: Zap,
                title: "High Performance",
                description:
                  "Optimized for speed and reliability with 99.9% uptime guarantee.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-gradient-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-YS-text mb-2">
                  {item.title}
                </h3>
                <p className="text-YS-text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-YS-text">
            Ready to get started?
          </h2>
          <p className="text-lg text-YS-text-muted mb-8 max-w-2xl mx-auto">
            Experience the power of YSAI with our free trial. No credit card
            required.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero" size="xl">
              Start Free Trial
            </Button>
            <Button variant="outline-glow" size="xl">
              View Documentation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;
