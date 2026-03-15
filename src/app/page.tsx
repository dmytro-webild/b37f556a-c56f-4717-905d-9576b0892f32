"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroLogoBillboard from "@/components/sections/hero/HeroLogoBillboard";
import ProductCardThree from "@/components/sections/product/ProductCardThree";
import TextSplitAbout from "@/components/sections/about/TextSplitAbout";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import TestimonialCardThirteen from "@/components/sections/testimonial/TestimonialCardThirteen";
import FaqBase from "@/components/sections/faq/FaqBase";
import ContactText from "@/components/sections/contact/ContactText";
import FooterMedia from "@/components/sections/footer/FooterMedia";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-shift"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="medium"
      sizing="mediumSizeLargeTitles"
      background="blurBottom"
      cardStyle="soft-shadow"
      primaryButtonStyle="flat"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Lumière"
          navItems={[
            { name: "Products", id: "products" },
            { name: "About", id: "about" },
            { name: "Reviews", id: "reviews" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Shop Now",            href: "#products"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroLogoBillboard
          logoText="Lumière"
          description="Skincare crafted with elegance and science. Discover the transformative power of luxury-infused formulas designed for radiant, healthy skin."
          buttons={[
            { text: "Explore Collection", href: "#products" },
            { text: "Learn More", href: "#about" }
          ]}
          background={{ variant: "sparkles-gradient" }}
          imageSrc="http://img.b2bpic.net/free-photo/skin-regeneration-product-still-life_23-2151232255.jpg"
          imageAlt="Luxury skincare products"
          mediaAnimation="slide-up"
          frameStyle="card"
          buttonAnimation="slide-up"
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardThree
          title="Our Signature Collection"
          description="Each product is meticulously formulated with premium ingredients to deliver visible results. Experience skincare redefined."
          products={[
            {
              id: "moisturizer",              name: "Velvet Hydration Cream",              price: "$68",              imageSrc: "http://img.b2bpic.net/free-photo/composition-bathroom-spa-objects_23-2147999900.jpg",              imageAlt: "Velvet Hydration Cream",              initialQuantity: 1
            },
            {
              id: "serum",              name: "Radiance Renewal Serum",              price: "$72",              imageSrc: "http://img.b2bpic.net/free-photo/arrangement-with-serum-plant_23-2148899353.jpg",              imageAlt: "Radiance Renewal Serum",              initialQuantity: 1
            },
            {
              id: "mask",              name: "Luminous Recovery Mask",              price: "$58",              imageSrc: "http://img.b2bpic.net/free-photo/decorative-present-boxes-white-background_181624-23440.jpg",              imageAlt: "Luminous Recovery Mask",              initialQuantity: 1
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "Shop All Products" }]}
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="Luxury Skincare Rooted in Nature"
          description={[
            "At Lumière, we believe that true beauty comes from understanding your skin's unique needs. Founded on the principles of clean beauty and scientific innovation, we blend time-honored botanical wisdom with cutting-edge dermatological research.",            "Every product is created with meticulous attention to ingredient sourcing, formulation purity, and environmental responsibility. We're committed to delivering transformative skincare that's as luxurious as it is effective, because you deserve nothing less than the best."
          ]}
          useInvertedBackground={false}
          buttons={[
            { text: "Our Story" },
            { text: "Sustainability" }
          ]}
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Beauty Professionals"
          description="Featured in leading beauty publications and recommended by dermatologists worldwide."
          names={[
            "Vogue Beauty",            "Harper's Bazaar",            "Elle Magazine",            "Allure",            "Marie Claire",            "Beauty Insider",            "Skincare Today"
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          showCard={true}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThirteen
          title="What Our Customers Say"
          description="Real results from real people. Join thousands of satisfied skin enthusiasts."
          testimonials={[
            {
              id: "1",              name: "Sarah Mitchell",              handle: "@skincare_love",              testimonial: "Lumière has completely transformed my skin. The Radiance Renewal Serum is pure magic – my complexion has never looked better. Worth every penny!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-blond-woman-with-trendy-hairstyle_23-2149430888.jpg",              imageAlt: "Sarah Mitchell"
            },
            {
              id: "2",              name: "Emma Richardson",              handle: "@beautywriter",              testimonial: "As a beauty editor, I've tested countless products. Lumière stands out for its quality, efficacy, and gorgeous packaging. A true luxury brand.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/side-view-beautiful-woman-with-folded-arms-looking-camera_23-2147876783.jpg",              imageAlt: "Emma Richardson"
            },
            {
              id: "3",              name: "Jessica Chen",              handle: "@dermatology_pro",              testimonial: "I recommend Lumière to all my patients. The formulations are scientifically sound and the results are impressive. Truly exceptional skincare.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/front-view-business-woman-thinking_23-2148317340.jpg",              imageAlt: "Jessica Chen"
            },
            {
              id: "4",              name: "Olivia Brooks",              handle: "@wellness_advocate",              testimonial: "The commitment to clean ingredients and sustainability is refreshing. My skin feels nourished and my conscience is clear. Lumière is the future of skincare.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-woman-holding-binoculars_107420-9646.jpg",              imageAlt: "Olivia Brooks"
            }
          ]}
          showRating={true}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqBase
          title="Frequently Asked Questions"
          description="Everything you need to know about our products and skincare philosophy."
          faqs={[
            {
              id: "1",              title: "Are your products suitable for all skin types?",              content: "Yes! Our collection is formulated to work beautifully across all skin types. We recommend starting with a patch test if you have very sensitive skin, and consult our skincare guides for personalized recommendations based on your unique needs."
            },
            {
              id: "2",              title: "What makes Lumière different from other premium brands?",              content: "We combine luxurious sensory experiences with scientifically-backed ingredients. Our formulations are cruelty-free, sustainably sourced, and designed in collaboration with dermatologists to deliver visible results without compromise."
            },
            {
              id: "3",              title: "How long before I see results?",              content: "Many customers notice improvements within 2-3 weeks of consistent use. However, skin transformation is gradual. For optimal results, we recommend using our products as a complete routine for 6-8 weeks."
            },
            {
              id: "4",              title: "Do you offer samples or trial sizes?",              content: "We offer deluxe sample sizes of our bestsellers. Contact our concierge team to request samples, or check our website for current trial offers. We want you to experience Lumière before committing to full sizes."
            },
            {
              id: "5",              title: "Is there a money-back guarantee?",              content: "Absolutely. We're confident in our products. If you're not completely satisfied within 60 days, we offer a full refund, no questions asked. Your satisfaction is our priority."
            }
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to elevate your skincare routine? Shop Lumière and experience luxury beauty crafted for you."
          buttons={[
            { text: "Shop Collection", href: "#products" },
            { text: "Get In Touch", href: "#footer" }
          ]}
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={false}
          animationType="reveal-blur"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/selfcare-products-arrangement_23-2149249587.jpg"
          imageAlt="Lumière luxury skincare"
          logoText="Lumière"
          copyrightText="© 2025 Lumière Skincare. All rights reserved."
          columns={[
            {
              title: "Shop",              items: [
                { label: "All Products", href: "#products" },
                { label: "Bestsellers", href: "#products" },
                { label: "New Arrivals", href: "#products" },
                { label: "Gift Sets", href: "#products" }
              ]
            },
            {
              title: "Support",              items: [
                { label: "Contact Us", href: "#contact" },
                { label: "Shipping Info", href: "#" },
                { label: "Returns", href: "#" },
                { label: "FAQ", href: "#faq" }
              ]
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "#about" },
                { label: "Sustainability", href: "#" },
                { label: "Blog", href: "#" },
                { label: "Careers", href: "#" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Cookie Policy", href: "#" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}