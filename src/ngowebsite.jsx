import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Users, Globe, Mail, ShieldCheck } from "lucide-react";

export default function NGOWebsite() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Navbar */}
      <header className="flex justify-between items-center p-6 shadow-md bg-white">
        <div className="flex items-center space-x-4">
          <img src="/logo.png" alt="Arthology Logo" className="h-14 w-auto" />
          <h1 className="text-xl md:text-2xl font-bold text-green-700 leading-tight">
            ARTHOLOGY SOCIAL AWARENESS FORUM
          </h1>
        </div>
        <nav className="space-x-6 hidden md:block">
          <a href="#about" className="hover:text-green-600">About</a>
          <a href="#mission" className="hover:text-green-600">Mission</a>
          <a href="#programs" className="hover:text-green-600">Programs</a>
          <a href="#team" className="hover:text-green-600">Team</a>
          <a href="#donate" className="hover:text-green-600">Donate</a>
          <a href="#compliance" className="hover:text-green-600">Compliance</a>
          <a href="#contact" className="hover:text-green-600">Contact</a>
        </nav>
        <Button className="rounded-2xl bg-green-600 hover:bg-green-700">Support Us</Button>
      </header>

      {/* Hero */}
      <section className="text-center py-20 px-6 bg-green-100">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-6 text-green-800"
        >
          Financial Inclusion with Professional Integrity
        </motion.h2>
        <p className="max-w-3xl mx-auto text-lg mb-6">
          ARTHOLOGY SOCIAL AWARENESS FORUM combines social responsibility with professional expertise to promote financial inclusion in Delhi through free taxation services and consultancy support.
        </p>
        <Button size="lg" className="rounded-2xl px-8 bg-green-600 hover:bg-green-700">
          Join Our Initiative
        </Button>
      </section>

      {/* About */}
      <section id="about" className="py-16 px-6 max-w-6xl mx-auto">
        <h3 className="text-3xl font-semibold mb-6 text-center">About Us</h3>
        <p className="text-center max-w-3xl mx-auto text-lg">
          Based in Delhi, we empower citizens through financial literacy, free ITR filing assistance, GST guidance, and regulatory consultancy. Our objective is to make financial compliance accessible to economically weaker sections and micro-entrepreneurs.
        </p>
      </section>

      {/* Mission */}
      <section id="mission" className="py-16 px-6 bg-white">
        <h3 className="text-3xl font-semibold mb-12 text-center">Our Mission</h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <Heart className="mx-auto mb-4 text-green-600" size={40} />
              <h4 className="text-xl font-semibold mb-2">Free Taxation Services</h4>
              <p>Free ITR filing support and GST compliance guidance.</p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <Users className="mx-auto mb-4 text-green-600" size={40} />
              <h4 className="text-xl font-semibold mb-2">Financial Consultancy</h4>
              <p>Advisory support for startups, MSMEs and individuals.</p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6 text-center">
              <Globe className="mx-auto mb-4 text-green-600" size={40} />
              <h4 className="text-xl font-semibold mb-2">Financial Literacy</h4>
              <p>Workshops and awareness programs promoting inclusion.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Programs */}
      <section id="programs" className="py-16 px-6 bg-green-50">
        <h3 className="text-3xl font-semibold mb-12 text-center">Our Programs</h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {["Free ITR Filing Camps", "GST Awareness Programs", "MSME Consultancy Support"].map((program, index) => (
            <Card key={index} className="rounded-2xl shadow-md">
              <CardContent className="p-6">
                <h4 className="text-xl font-semibold mb-2">{program}</h4>
                <p>Structured initiatives supporting financially weaker sections.</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-16 px-6 bg-white">
        <h3 className="text-3xl font-semibold mb-10 text-center">Our Team</h3>
        <div className="max-w-4xl mx-auto text-center text-lg">
          <p className="mb-4">
            Our organization is led by a dedicated team of experienced professionals and ex-bankers with strong expertise in taxation, finance, compliance, and regulatory advisory.
          </p>
          <p>
            The team ensures transparency, ethical standards, and professional excellence while delivering free services to beneficiaries.
          </p>
        </div>
      </section>

      {/* Donate Section */}
      <section id="donate" className="py-16 px-6 bg-green-100">
        <h3 className="text-3xl font-semibold mb-10 text-center">Support Our Cause</h3>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg mb-6">
            Donations are eligible for tax benefits under 80G. Your contribution helps us provide free taxation and consultancy services to those in need.
          </p>

          {/* UPI QR Code */}
          <div className="flex flex-col items-center space-y-4">
            <img
              src="/upi-qr.png"
              alt="UPI QR Code"
              className="h-48 w-48 object-contain border rounded-2xl shadow-md bg-white p-2"
            />
            <p className="font-semibold text-lg">UPI ID: arthology@upi</p>
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section id="compliance" className="py-16 px-6 bg-white">
        <h3 className="text-3xl font-semibold mb-10 text-center">Legal & Compliance</h3>
        <div className="max-w-3xl mx-auto">
          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-8 text-center">
              <ShieldCheck className="mx-auto mb-4 text-green-600" size={42} />
              <p className="text-lg mb-3"><strong>12A Registration:</strong> AARCA2698GE20221</p>
              <p className="text-lg mb-3"><strong>80G Registration:</strong> AARCA2698GF20221</p>
              <p className="text-md text-gray-600">Donations qualify for tax benefits under the Income Tax Act.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 px-6 bg-gray-50">
        <h3 className="text-3xl font-semibold mb-6 text-center">Contact Us</h3>
        <div className="max-w-xl mx-auto text-center">
          <Mail className="mx-auto mb-4 text-green-600" size={40} />
          <p className="mb-2 font-medium">Operating City: Delhi</p>
          <p className="mb-4">Email: info@arthologyforum.org</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-700 text-white text-center p-6 mt-10">
        <p>© {new Date().getFullYear()} ARTHOLOGY SOCIAL AWARENESS FORUM. All rights reserved.</p>
      </footer>
    </div>
  );
}
