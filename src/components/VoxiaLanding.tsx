import React, { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import GlareHover from "./ui/GlareHover";
import {
  ArrowRight,
  Brain,
  Zap,
  Users,
  Star,
  Twitter,
  Github,
  Linkedin,
} from "lucide-react";
import { Mic2, Menu } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "../components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const YSLanding = () => {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Intersection Observer for animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up");
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observe all sections for animations
    const sections = document.querySelectorAll(".animate-on-scroll");
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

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
                    href="/features"
                    className="text-YS-text-muted hover:text-YS-blue transition-colors"
                  >
                    Features
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink
                    href="/about"
                    className="text-YS-text-muted hover:text-YS-blue transition-colors"
                  >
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

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden"
      >
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-blur opacity-30"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-YS-blue/10 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-YS-purple/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "-3s" }}
        ></div>

        <div className="relative z-10 text-center max-w-5xl mx-auto">
          {/* Trust Indicators */}
          <div
            className="mb-8 mt-8 animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="inline-flex items-center space-x-2 bg-YS-dark-lighter/50 rounded-full px-4 py-2 border border-YS-text/10">
              <div className="flex -space-x-2">
                <div className="w-6 h-6 bg-gradient-primary rounded-full border-2 border-YS-dark"></div>
                <div className="w-6 h-6 bg-YS-purple rounded-full border-2 border-YS-dark"></div>
                <div className="w-6 h-6 bg-YS-blue rounded-full border-2 border-YS-dark"></div>
              </div>
              <span className="text-YS-text-muted text-sm">
                Trusted by over 5K+ companies
              </span>
            </div>
          </div>

          {/* Main Headline */}
          <h1
            className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            Transform customer{" "}
            <span className="text-gradient-primary">engagement</span> with
            intelligent <span className="text-gradient-primary">Voice AI</span>
          </h1>

          {/* Subtitle */}
          <p
            className="text-xl md:text-2xl text-YS-text-muted mb-8 max-w-3xl mx-auto animate-fade-in-up"
            style={{ animationDelay: "0.6s" }}
          >
            Seamlessly integrate advanced voice AI technology into any platform.
            Enhance customer experiences with natural conversations and
            intelligent automation.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up"
            style={{ animationDelay: "0.8s" }}
          >
            <Button  variant="hero" size="xl" className="group">

              Explore Live Demo

              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <a href="/about">
            <Button variant="glass" size="xl">
              Get Started Free
            </Button>
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-on-scroll">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                The future of
                <span className="text-gradient-primary">
                  {" "}
                  voice technology
                </span>{" "}
                is here
              </h2>
              <p className="text-lg text-YS-text-muted mb-8 leading-relaxed">
                YSAI leverages cutting-edge artificial intelligence to create
                natural, intuitive voice experiences. Our platform enables
                businesses to build sophisticated voice applications that
                understand context, emotion, and intent.
              </p>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-YS-text">
                    Real-time voice processing with 99.9% accuracy
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-YS-text">
                    Multi-language support for global reach
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-YS-text">
                    Enterprise-grade security and compliance
                  </span>
                </div>
              </div>
            </div>

            <div
              className="animate-on-scroll"
              style={{ animationDelay: "0.2s" }}
            >
              <div style={{}}>
                <GlareHover
                  glareColor="#5069f1"
                  glareOpacity={0.3}
                  glareAngle={-30}
                  glareSize={300}
                  transitionDuration={800}
                  playOnce={false}
                >
                  <div className="relative">
                    <div className="bg-gradient-primary/20 rounded-2xl p-8 backdrop-blur-sm border border-YS-blue/20">
                      <div className="grid grid-cols-2 gap-6">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-YS-blue mb-2">
                            99.9%
                          </div>
                          <div className="text-YS-text-muted">Accuracy</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-YS-blue mb-2">
                            50ms
                          </div>
                          <div className="text-YS-text-muted">
                            Response Time
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-YS-blue mb-2">
                            5K+
                          </div>
                          <div className="text-YS-text-muted">Companies</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-YS-blue mb-2">
                            24/7
                          </div>
                          <div className="text-YS-text-muted">Availability</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </GlareHover>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Loved by
              <span className="text-gradient-primary"> industry leaders</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                quote:
                  "YSAI transformed our customer service. The natural conversation flow and accuracy are unmatched. Our customer satisfaction scores increased by 40%.",
                author: "Sarah Chen",
                role: "Chief Technology Officer",
                company: "TechFlow Solutions",
              },
              {
                quote:
                  "Integration was seamless, and the results were immediate. YSAI's voice technology helped us reduce response times while improving user engagement significantly.",
                author: "Marcus Rodriguez",
                role: "Head of Product",
                company: "InnovateCorp",
              },
            ].map((testimonial, index) => (
              <Card
                key={index}
                className="animate-on-scroll backdrop-blur-glass border-YS-text/10 p-6"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-0">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-YS-blue fill-current"
                      />
                    ))}
                  </div>
                  <p className="text-YS-text mb-6 text-lg italic leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  <div>
                    <div className="font-semibold text-YS-text">
                      {testimonial.author}
                    </div>
                    <div className="text-YS-text-muted">{testimonial.role}</div>
                    <div className="text-YS-blue">{testimonial.company}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        style={{ width: "100%" }}
        className="py-24 px-6 bg-YS-dark-lighter/30"
      >
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 ">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Powerful features for
              <span className="text-gradient-primary"> modern businesses</span>
            </h2>
            <p className="text-lg text-YS-text-muted max-w-2xl mx-auto">
              Everything you need to build exceptional voice experiences that
              engage, convert, and delight your customers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Brain,
                title: "Advanced NLP",
                description:
                  "Understand context, intent, and emotion in natural conversations with state-of-the-art language processing.",
                delay: "0s",
              },
              {
                icon: Zap,
                title: "Real-time Processing",
                description:
                  "Lightning-fast voice recognition and response generation for seamless user experiences.",
                delay: "0.1s",
              },
              {
                icon: Users,
                title: "Multi-user Support",
                description:
                  "Handle multiple conversations simultaneously with intelligent routing and personalization.",
                delay: "0.2s",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="animate-on-scroll backdrop-blur-glass border-YS-text/10 hover:border-YS-blue/30 transition-all duration-300 group"
                style={{ animationDelay: feature.delay }}
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-YS-text mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-YS-text-muted leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-blur">
        <div className="container mx-auto max-w-4xl text-center animate-on-scroll">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to revolutionize your
            <span className="text-gradient-primary"> customer experience?</span>
          </h2>
          <p className="text-lg text-YS-text-muted mb-8 max-w-2xl mx-auto">
            Join thousands of companies already using YSAI to create exceptional
            voice experiences.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero" size="xl" className="group">
              Start Free Trial
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline-glow" size="xl">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-YS-dark-lighter/50 border-t border-YS-text/10 py-12 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <Mic2 className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-YS-text">YSAI</span>
              </div>
              <p className="text-YS-text-muted mb-4">
                Transforming customer engagement with intelligent voice AI
                solutions.
              </p>
              <div className="flex space-x-4">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-YS-text-muted hover:text-YS-blue"
                >
                  <Twitter className="w-5 h-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-YS-text-muted hover:text-YS-blue"
                >
                  <Github className="w-5 h-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-YS-text-muted hover:text-YS-blue"
                >
                  <Linkedin className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <div>
              <h3 className="text-YS-text font-semibold mb-4">Product</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-YS-text-muted hover:text-YS-blue transition-colors"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-YS-text-muted hover:text-YS-blue transition-colors"
                  >
                    Pricing
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-YS-text-muted hover:text-YS-blue transition-colors"
                  >
                    Documentation
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-YS-text-muted hover:text-YS-blue transition-colors"
                  >
                    API Reference
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-YS-text font-semibold mb-4">Company</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-YS-text-muted hover:text-YS-blue transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-YS-text-muted hover:text-YS-blue transition-colors"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-YS-text-muted hover:text-YS-blue transition-colors"
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-YS-text-muted hover:text-YS-blue transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-YS-text/10 mt-8 pt-8 text-center">
            <p className="text-YS-text-muted">
              &copy; 2024 YSAI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default YSLanding;
