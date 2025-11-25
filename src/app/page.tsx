"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroSplitStacked from '@/components/sections/hero/HeroSplitStacked';
import TagAbout from '@/components/sections/about/TagAbout';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TeamCardTwo from '@/components/sections/team/TeamCardTwo';
import TestimonialCardFour from '@/components/sections/testimonial/TestimonialCardFour';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import ContactCenterForm from '@/components/sections/contact/ContactCenterForm';
import FooterBase from '@/components/sections/footer/FooterBase';
import { ShieldCheck, Star, Users, CheckCircle, Linkedin } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="small"
      sizing="medium"
      background="none"
      cardStyle="gradient-bordered"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="layered"
      showBlurBottom={true}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="MediCare Cannabis"
          navItems={[
            { name: "Products", id: "products" },
            { name: "About", id: "about" },
            { name: "Education", id: "education" },
            { name: "FAQ", id: "faq" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitStacked
          title="Quality Medical Cannabis Solutions"
          description="Lab-tested, professionally formulated cannabis products prescribed by licensed healthcare providers. Your trusted source for therapeutic wellness."
          tag="Licensed Medical Provider"
          tagIcon={ShieldCheck}
          buttons={[
            { text: "Browse Products", href: "products" },
            { text: "Schedule Consultation", href: "contact" }
          ]}
          mediaItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081731381-jkehfn28.jpg",
              imageAlt: "Premium cannabis product packaging"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081732540-qghwu3ia.jpg",
              imageAlt: "Medical cannabis laboratory"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081733541-mb1y6gqe.jpg",
              imageAlt: "Cannabis oils and tinctures"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081734887-b8yrfo3x.jpg",
              imageAlt: "Medical consultation setup"
            }
          ]}
          stackedVariant="card"
          imagePosition="right"
        />
      </div>

      <div id="about" data-section="about">
        <TagAbout
          tag="Our Mission"
          description="MediCare Cannabis is committed to providing patients with safe, compliant, and effective medical cannabis products. Every product undergoes rigorous testing for potency, purity, and safety. Our team of licensed healthcare professionals ensures personalized care and evidence-based guidance for optimal therapeutic outcomes."
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardOne
          title="Featured Products"
          description="Explore our curated selection of medical-grade cannabis products, all lab-tested and professionally formulated"
          tag="Best Sellers"
          tagIcon={Star}
          textboxLayout="default"
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          products={[
            {
              id: "1",
              name: "CBD Oil 1000mg",
              price: "$65",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081735944-8bg5w9kp.jpg",
              imageAlt: "CBD oil tincture bottle"
            },
            {
              id: "2",
              name: "THC Capsules 10mg",
              price: "$55",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081737094-yy0lzlr6.jpg",
              imageAlt: "THC capsules medical"
            },
            {
              id: "3",
              name: "Topical Relief Cream",
              price: "$45",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081738406-q10udamm.jpg",
              imageAlt: "Cannabis topical cream"
            }
          ]}
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardTwo
          title="Medical Team"
          description="Licensed healthcare professionals dedicated to patient care"
          tag="Expert Staff"
          tagIcon={Users}
          textboxLayout="default"
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          members={[
            {
              id: "1",
              name: "Dr. Sarah Mitchell",
              role: "Clinical Director",
              description: "MD with 15 years cannabis research experience",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081739430-1hiah1u2.jpg",
              imageAlt: "Dr. Sarah Mitchell",
              socialLinks: [
                { icon: Linkedin, url: "https://linkedin.com" }
              ]
            },
            {
              id: "2",
              name: "Dr. James Chen",
              role: "Pharmacist Specialist",
              description: "PharmD certified in medical cannabis formulations",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081740474-qaez7kyb.jpg",
              imageAlt: "Dr. James Chen",
              socialLinks: [
                { icon: Linkedin, url: "https://linkedin.com" }
              ]
            },
            {
              id: "3",
              name: "Emma Rodriguez",
              role: "Patient Care Manager",
              description: "Dedicated to personalized patient consultation",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081741882-zpk4754m.jpg",
              imageAlt: "Emma Rodriguez",
              socialLinks: [
                { icon: Linkedin, url: "https://linkedin.com" }
              ]
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFour
          title="Patient Testimonials"
          description="Real stories from patients who trust MediCare Cannabis"
          tag="Verified Reviews"
          tagIcon={CheckCircle}
          textboxLayout="default"
          testimonials={[
            {
              id: "1",
              name: "Michael Torres",
              role: "Patient",
              company: "MediCare Member",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081742862-v6ojdjy4.jpg",
              imageAlt: "Michael Torres"
            },
            {
              id: "2",
              name: "Jennifer Lee",
              role: "Patient",
              company: "MediCare Member",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081743706-koocgcy1.jpg",
              imageAlt: "Jennifer Lee"
            },
            {
              id: "3",
              name: "David Winters",
              role: "Patient",
              company: "MediCare Member",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081744579-l7k6abkf.jpg",
              imageAlt: "David Winters"
            },
            {
              id: "4",
              name: "Patricia Adams",
              role: "Patient",
              company: "MediCare Member",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764081745539-qkha9bff.jpg",
              imageAlt: "Patricia Adams"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Common Questions"
          sideDescription="Find answers to frequently asked questions about medical cannabis products and services"
          textPosition="left"
          animationType="smooth"
          faqs={[
            {
              id: "1",
              title: "Is medical cannabis legal?",
              content: "Medical cannabis is legal in many states with proper licensing and prescriptions. MediCare Cannabis operates fully compliant with all state and local regulations. Patients must have a valid recommendation from a licensed healthcare provider."
            },
            {
              id: "2",
              title: "How do I get started?",
              content: "Schedule a consultation with our team. We'll review your medical history, discuss treatment options, and help determine if medical cannabis is appropriate for your condition. Our licensed providers will guide you through the entire process."
            },
            {
              id: "3",
              title: "Are all products tested?",
              content: "Yes. Every product undergoes rigorous third-party laboratory testing for potency, pesticides, heavy metals, and microbial contaminants. We maintain full transparency with complete lab reports available for all items."
            },
            {
              id: "4",
              title: "What conditions qualify?",
              content: "Qualifying conditions vary by state but typically include chronic pain, anxiety, PTSD, epilepsy, cancer, and other serious medical conditions. Our healthcare providers can assess whether your condition may qualify under your state's medical cannabis program."
            },
            {
              id: "5",
              title: "How are dosages determined?",
              content: "Dosages are personalized based on your condition, medical history, and individual response. Our clinical team provides detailed dosing guidance and follows up regularly to optimize your treatment plan for best results."
            },
            {
              id: "6",
              title: "What payment methods do you accept?",
              content: "We accept cash, debit cards, and credit cards. Payment options are compliant with state banking regulations for medical cannabis retailers. All transactions are secure and confidential."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenterForm
          title="Schedule Your Consultation"
          description="Connect with our medical team to discuss your cannabis treatment options. Fill out the form and we will contact you within 24 hours."
          inputs={[
            {
              name: "fullName",
              type: "text",
              placeholder: "Full Name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Email Address",
              required: true
            },
            {
              name: "phone",
              type: "tel",
              placeholder: "Phone Number",
              required: true
            },
            {
              name: "condition",
              type: "text",
              placeholder: "Medical Condition",
              required: true
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us more about your health goals and questions...",
            rows: 5,
            required: true
          }}
          buttonText="Request Consultation"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="MediCare Cannabis"
          copyrightText="© 2025 MediCare Cannabis. All rights reserved. Licensed Medical Cannabis Provider."
          columns={[
            {
              title: "Products",
              items: [
                { label: "CBD Products", href: "products" },
                { label: "THC Products", href: "products" },
                { label: "Topicals", href: "products" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About Us", href: "about" },
                { label: "Our Team", href: "#team" },
                { label: "Contact", href: "contact" }
              ]
            },
            {
              title: "Legal",
              items: [
                { label: "Privacy Policy", href: "#privacy" },
                { label: "Terms of Service", href: "#terms" },
                { label: "Compliance", href: "#compliance" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}