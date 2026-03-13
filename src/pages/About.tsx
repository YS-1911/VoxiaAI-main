import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mic2, Target, Heart, Zap, Users, Award } from "lucide-react";
import RippleGrid from '../components/ui/RippleGrid.jsx';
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

const About = () => {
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
            About <span className="text-gradient-primary">YSAI</span>
          </h1>
          <p
            className="text-xl text-YS-text-muted max-w-2xl mx-auto animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            We're on a mission to revolutionize customer engagement through
            intelligent voice technology that feels natural and human.
          </p>
        </div>
      </section>

</div>

      {/* Mission Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-YS-text">
                Our <span className="text-gradient-primary">Mission</span>
              </h2>
              <p className="text-lg text-YS-text-muted mb-6 leading-relaxed">
                At YSAI, we believe that every customer interaction should feel
                personal, intuitive, and meaningful. Our cutting-edge voice AI
                technology bridges the gap between businesses and their
                customers, creating experiences that are not just efficient, but
                genuinely engaging.
              </p>
              <p className="text-lg text-YS-text-muted leading-relaxed">
                Founded in 2023 by a team of AI researchers and customer
                experience experts, we've already helped over 5,000 companies
                transform their customer engagement strategies with voice-first
                solutions.
              </p>
            </div>

            <div
              className="animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center bg-YS-dark-lighter/50 rounded-xl p-6 border border-YS-text/10">
                  <div className="text-3xl font-bold text-YS-blue mb-2">
                    5K+
                  </div>
                  <div className="text-YS-text-muted">Companies Trust Us</div>
                </div>
                <div className="text-center bg-YS-dark-lighter/50 rounded-xl p-6 border border-YS-text/10">
                  <div className="text-3xl font-bold text-YS-blue mb-2">
                    50M+
                  </div>
                  <div className="text-YS-text-muted">
                    Conversations Processed
                  </div>
                </div>
                <div className="text-center bg-YS-dark-lighter/50 rounded-xl p-6 border border-YS-text/10">
                  <div className="text-3xl font-bold text-YS-blue mb-2">
                    99.9%
                  </div>
                  <div className="text-YS-text-muted">Uptime Guarantee</div>
                </div>
                <div className="text-center bg-YS-dark-lighter/50 rounded-xl p-6 border border-YS-text/10">
                  <div className="text-3xl font-bold text-YS-blue mb-2">
                    50+
                  </div>
                  <div className="text-YS-text-muted">Languages Supported</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-6 bg-YS-dark-lighter/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-YS-text">
              Our <span className="text-gradient-primary">Values</span>
            </h2>
            <p className="text-lg text-YS-text-muted max-w-2xl mx-auto">
              The principles that guide everything we do at YSAI.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: "Innovation First",
                description:
                  "We push the boundaries of what's possible with voice AI, constantly innovating to deliver cutting-edge solutions.",
              },
              {
                icon: Heart,
                title: "Human-Centered",
                description:
                  "Technology should enhance human connections, not replace them. We design with empathy and understanding.",
              },
              {
                icon: Zap,
                title: "Excellence",
                description:
                  "We're committed to delivering exceptional quality in every product, service, and customer interaction.",
              },
            ].map((value, index) => (
              <Card
                key={index}
                className="backdrop-blur-glass border-YS-text/10 hover:border-YS-blue/30 transition-all duration-300 group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-primary rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-YS-text mb-3">
                    {value.title}
                  </h3>
                  <p className="text-YS-text-muted leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-YS-text">
              Meet Our <span className="text-gradient-primary">Team</span>
            </h2>
            <p className="text-lg text-YS-text-muted max-w-2xl mx-auto">
              Passionate experts from AI research, customer experience, and
              technology innovation.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Dr. Sarah Chen",
                role: "Chief Technology Officer",
                background: "Former AI Research Director at Google",
                expertise: "Natural Language Processing, Machine Learning",
              },
              {
                name: "Marcus Rodriguez",
                role: "Head of Product",
                background: "Ex-Senior PM at Microsoft Azure",
                expertise: "Product Strategy, Voice Interfaces",
              },
              {
                name: "Elena Petrov",
                role: "VP of Engineering",
                background: "Former Engineering Lead at Amazon Alexa",
                expertise: "Voice Systems, Scalable Architecture",
              },
            ].map((member, index) => (
              <Card
                key={index}
                className="backdrop-blur-glass border-YS-text/10 hover:border-YS-blue/30 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="w-20 h-20 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-YS-text mb-1">
                    {member.name}
                  </h3>
                  <div className="text-YS-blue font-medium mb-2">
                    {member.role}
                  </div>
                  <div className="text-YS-text-muted text-sm mb-2">
                    {member.background}
                  </div>
                  <div className="text-YS-text-muted text-sm">
                    {member.expertise}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-16 px-6 bg-YS-dark-lighter/30">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-YS-text">
            Recognition & <span className="text-gradient-primary">Awards</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                award: "AI Innovation Award",
                year: "2024",
                organization: "TechCrunch Disrupt",
              },
              {
                award: "Best Voice AI Platform",
                year: "2024",
                organization: "Voice Summit",
              },
              {
                award: "Customer Choice Award",
                year: "2023",
                organization: "G2 Crowd",
              },
            ].map((recognition, index) => (
              <div
                key={index}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-gradient-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-YS-text mb-2">
                  {recognition.award}
                </h3>
                <p className="text-YS-text-muted">
                  {recognition.organization} • {recognition.year}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-YS-text">
            Ready to join our journey?
          </h2>
          <p className="text-lg text-YS-text-muted mb-8 max-w-2xl mx-auto">
            Be part of the voice AI revolution. Start transforming your customer
            experiences today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero" size="xl">
              Get Started Today
            </Button>
            <Button variant="outline-glow" size="xl">
              Contact Our Team
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
