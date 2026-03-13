import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Mic2,
  Star,
  Quote,
  TrendingUp,
  Users,
  MessageCircle,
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

const Testimonials = () => {
  return (
    <div className="min-h-screen bg-gradient-background">
      {/* Navigation */}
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


<div style={{position: 'relative', height: '500px', overflow: 'hidden'}}>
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
      <section className="pt-32 pb-16 px-6" style={{
            position: "absolute",
            top: 20,
            left: 0,
            right: 0,
            bottom: 0,
          }}>
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
            Customer{" "}
            <span className="text-gradient-primary">Success Stories</span>
          </h1>
          <p
            className="text-xl text-YS-text-muted max-w-2xl mx-auto animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            Discover how leading companies are transforming their customer
            engagement with YSAI.
          </p>
        </div>
      </section>

</div>

      {/* Stats Section */}
      <section className="py-16 px-6 bg-YS-dark-lighter/30">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: "5,000+", label: "Happy Customers", icon: Users },
              { number: "98%", label: "Customer Satisfaction", icon: Star },
              {
                number: "40%",
                label: "Avg. Engagement Increase",
                icon: TrendingUp,
              },
              {
                number: "50M+",
                label: "Conversations Handled",
                icon: MessageCircle,
              },
            ].map((stat, index) => (
              <div
                key={index}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-gradient-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-YS-blue mb-2">
                  {stat.number}
                </div>
                <div className="text-YS-text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Testimonials */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-YS-text">
              What Our{" "}
              <span className="text-gradient-primary">Customers Say</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {[
              {
                quote:
                  "YSAI completely transformed our customer service experience. The natural conversation flow and incredible accuracy have increased our customer satisfaction scores by 40%. Our team can now focus on complex issues while YSAI handles routine inquiries perfectly.",
                author: "Sarah Chen",
                role: "Chief Technology Officer",
                company: "TechFlow Solutions",
                industry: "Technology",
                results: [
                  "40% increase in satisfaction",
                  "60% reduction in response time",
                  "300% ROI in first quarter",
                ],
              },
              {
                quote:
                  "Integration was seamless, and the results were immediate. YSAI's voice technology helped us reduce response times while significantly improving user engagement. The multilingual support opened up new markets for us.",
                author: "Marcus Rodriguez",
                role: "Head of Product",
                company: "InnovateCorp",
                industry: "E-commerce",
                results: [
                  "50% faster response times",
                  "35% increase in conversions",
                  "Expanded to 12 new markets",
                ],
              },
            ].map((testimonial, index) => (
              <Card
                key={index}
                className="backdrop-blur-glass border-YS-text/10 hover:border-YS-blue/30 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <Quote className="w-8 h-8 text-YS-blue mr-3" />
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 text-YS-blue fill-current"
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-YS-text text-lg italic leading-relaxed mb-6">
                    "{testimonial.quote}"
                  </p>

                  <div className="border-t border-YS-text/10 pt-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="font-semibold text-YS-text text-lg">
                          {testimonial.author}
                        </div>
                        <div className="text-YS-text-muted">
                          {testimonial.role}
                        </div>
                        <div className="text-YS-blue font-medium">
                          {testimonial.company}
                        </div>
                        <div className="text-YS-text-muted text-sm">
                          {testimonial.industry}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-YS-text font-medium mb-2">
                        Key Results:
                      </h4>
                      {testimonial.results.map((result, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <div className="w-4 h-4 bg-gradient-primary rounded-full flex items-center justify-center">
                            <span className="text-white text-xs">✓</span>
                          </div>
                          <span className="text-YS-text-muted text-sm">
                            {result}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* More Testimonials Grid */}
      <section className="py-16 px-6 bg-YS-dark-lighter/30">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  "YSAI's real-time processing is incredible. Our customers get instant, accurate responses that feel completely natural.",
                author: "Jennifer Park",
                role: "Customer Success Manager",
                company: "StreamlineSupport",
              },
              {
                quote:
                  "The multilingual capabilities opened up global markets we never thought possible. Implementation was surprisingly straightforward.",
                author: "Ahmed Hassan",
                role: "International Expansion Lead",
                company: "GlobalTech Solutions",
              },
              {
                quote:
                  "Security and compliance features gave us confidence to use YSAI for sensitive customer data. Outstanding platform.",
                author: "Dr. Lisa Thompson",
                role: "Chief Security Officer",
                company: "HealthFirst Systems",
              },
              {
                quote:
                  "The analytics insights have been game-changing for optimizing our customer interactions and improving satisfaction.",
                author: "Robert Kim",
                role: "Data Analytics Director",
                company: "InsightCorp",
              },
              {
                quote:
                  "ROI was evident within the first month. YSAI reduced our support costs while dramatically improving customer experience.",
                author: "Maria Gonzalez",
                role: "Operations Manager",
                company: "EfficientOps",
              },
              {
                quote:
                  "The API integration was seamless. Our development team had YSAI up and running in our platform within days.",
                author: "Tom Chen",
                role: "Lead Developer",
                company: "DevForward",
              },
            ].map((testimonial, index) => (
              <Card
                key={index}
                className="backdrop-blur-glass border-YS-text/10 hover:border-YS-blue/30 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-YS-blue fill-current"
                      />
                    ))}
                  </div>

                  <p className="text-YS-text italic leading-relaxed mb-4">
                    "{testimonial.quote}"
                  </p>

                  <div className="border-t border-YS-text/10 pt-4">
                    <div className="font-semibold text-YS-text">
                      {testimonial.author}
                    </div>
                    <div className="text-YS-text-muted text-sm">
                      {testimonial.role}
                    </div>
                    <div className="text-YS-blue text-sm font-medium">
                      {testimonial.company}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Success */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-YS-text">
              Success Across{" "}
              <span className="text-gradient-primary">Industries</span>
            </h2>
            <p className="text-lg text-YS-text-muted max-w-2xl mx-auto">
              YSAI delivers exceptional results across diverse sectors and use
              cases.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                industry: "Healthcare",
                improvement: "45% efficiency gain",
                companies: "200+",
              },
              {
                industry: "E-commerce",
                improvement: "60% faster support",
                companies: "1,500+",
              },
              {
                industry: "Financial",
                improvement: "99.9% security uptime",
                companies: "150+",
              },
              {
                industry: "Technology",
                improvement: "40% cost reduction",
                companies: "2,000+",
              },
            ].map((sector, index) => (
              <div
                key={index}
                className="text-center bg-YS-dark-lighter/50 rounded-xl p-6 border border-YS-text/10 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-xl font-semibold text-YS-text mb-2">
                  {sector.industry}
                </h3>
                <div className="text-YS-blue font-medium mb-1">
                  {sector.improvement}
                </div>
                <div className="text-YS-text-muted text-sm">
                  {sector.companies} companies
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-YS-text">
            Join thousands of satisfied customers
          </h2>
          <p className="text-lg text-YS-text-muted mb-8 max-w-2xl mx-auto">
            Start your YSAI journey today and see why leading companies trust us
            with their customer engagement.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero" size="xl">
              Start Your Success Story
            </Button>
            <Button variant="outline-glow" size="xl">
              Schedule a Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
