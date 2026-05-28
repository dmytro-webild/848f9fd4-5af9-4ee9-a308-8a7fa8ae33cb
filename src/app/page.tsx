"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="mediumLarge"
        sizing="mediumLarge"
        background="fluid"
        cardStyle="glass-elevated"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Menu",
          id: "#menu",
        },
        {
          name: "Reviews",
          id: "#reviews",
        },
        {
          name: "FAQs",
          id: "#faqs",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-photo/top-view-delicious-food-table-still-life_23-2150751960.jpg"
      logoAlt="The White Cashew logo"
      brandName="The White Cashew"
      button={{
        text: "Reserve a Table",
        href: "#contact",
      }}
    />
  </div>

  <div id="home" data-section="home">
      <HeroSplitDoubleCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="The White Cashew"
      description="Experience the bliss. A rooftop restaurant where perfect ambiance, taste, and quality unite for exquisite North Indian, Asian, and Continental delights."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/rustic-chandelier-made-bulbs-ropes-dining-table-vintage-kitchen_181624-9173.jpg",
          imageAlt: "Rooftop ambiance at night",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-from-afar-stuffed-cabbage-stuffed-cabbage-bowls-herbs-white-yellow-sauces-black-pepper-spices-rice-sour-cream-multicolored-checkered-tablecloth-dark-surface_140725-118672.jpg",
          imageAlt: "Platter of North Indian dishes",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/hands-unrecognizable-woman-putting-plate-biscuits-lovely-christmas-table_1098-20384.jpg",
          imageAlt: "Cozy dining table with candlelight",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/couple-having-date-together-luxurious-restaurant_23-2150517423.jpg",
          imageAlt: "Scenic rooftop view from restaurant",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-cooking_23-2148723237.jpg",
          imageAlt: "Chef preparing a gourmet dish",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/chocolate-fondue-with-sugar-dust-vanilla-ice-cream-image_114579-2313.jpg",
          imageAlt: "Elegant dessert presentation",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/bar-tender-sprinkles-golden-glitter-into-cocktail-champagne-glass_141793-2004.jpg",
          imageAlt: "Signature cocktails at the bar",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/arrangement-different-pakistan-goodies_23-2148821571.jpg",
          imageAlt: "Traditional Indian Thali meal",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-women-learning-make-sushi_23-2151202949.jpg",
          imageAlt: "Asian fusion and Continental dishes",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/fried-fish-with-vegetables-white-wine_140725-9668.jpg",
          imageAlt: "Wine pairing with fine dining",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/table-arrangement-with-food-wedding-event_23-2150292091.jpg",
          imageAlt: "Restaurant interior with lush greenery",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-people-vaping-from-hookah-bar_23-2149194192.jpg",
          imageAlt: "Private dining room setup",
        },
      ]}
      buttons={[
        {
          text: "View Menu",
          href: "#menu",
        },
        {
          text: "Reserve Your Table",
          href: "#contact",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-with-food_23-2149250084.jpg",
          alt: "Happy customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-african-american-woman-cafe_273609-5052.jpg",
          alt: "Satisfied guest",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-man-smiling-kitchen_23-2150771051.jpg",
          alt: "Head chef",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-restaurant-waiter-wearing-professional-uniform-apron_482257-111601.jpg",
          alt: "Friendly waiter",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-holding-cocktail-with-her-friend_23-2147859558.jpg",
          alt: "Guest with drink",
        },
      ]}
      avatarText="Join our 5-star diners"
      marqueeItems={[
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/wooden-table-with-glasses_1203-1742.jpg",
          alt: "Restaurant interior detail",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/chilies-kaffir-lime-leaves-bitter-gourd-tomatoes-stacked-together-white-plate_1150-20846.jpg",
          alt: "Close up of gourmet dish",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/front-view-friends-with-delicious-kombucha-outdoors_23-2150553754.jpg",
          alt: "Rooftop bar scene",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/woman-clanging-glasses-wine-with-man-table_23-2148024483.jpg",
          alt: "Wine glasses clinking",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/vegetables-dough-grey-wooden-surface_176420-6806.jpg",
          alt: "Fresh culinary ingredients",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="About Our Rooftop Oasis"
      description={[
        "Nestled on the G+3rd Floor of Aruna Arcade, The White Cashew offers a serene escape in Sainikpuri. We pride ourselves on creating a pleasant ambiance filled with greenery, candlelight, and cozy corners, perfect for both lunch and dinner.",
        "Enjoy our exquisite North Indian, Asian, and Continental cuisine, crafted with fresh ingredients and passion. Whether it's a family gathering or a romantic evening, our rooftop setting promises an unforgettable dining experience.",
      ]}
      buttons={[
        {
          text: "Our Story",
        },
      ]}
      showBorder={false}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardEight
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "All You Can Eat",
          description: "Savor an unlimited selection of our finest dishes with our special 'All You Can Eat' service.",
          imageSrc: "http://img.b2bpic.net/free-photo/group-people-discussing-table_23-2148212369.jpg",
          imageAlt: "All you can eat buffet spread",
        },
        {
          title: "Outdoor Seating",
          description: "Dine under the stars with our beautiful outdoor seating, offering stunning views and a refreshing breeze.",
          imageSrc: "http://img.b2bpic.net/free-photo/patio-with-stone-table-chairs-with-view-lake_181624-18481.jpg",
          imageAlt: "Outdoor seating area",
        },
        {
          title: "Private Dining Rooms",
          description: "Host intimate gatherings or special celebrations in our elegantly designed private dining rooms.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-adult-couple-have-luxury-dinner-evening-time_146671-14526.jpg",
          imageAlt: "Private dining room",
        },
      ]}
      title="Our Signature Offerings"
      description="Discover what makes The White Cashew truly special: unique dining experiences and exceptional hospitality."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "1",
          name: "Apricot Delight",
          price: "₹350",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-lamb-topped-with-vanilla-ice-cream-placed-lipstick-perfume_140725-2520.jpg",
          imageAlt: "Apricot Delight dessert",
        },
        {
          id: "2",
          name: "Broccoli Soup",
          price: "₹220",
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-shot-bowl-tomato-soup-plate-salad-bread-wooden-board_181624-35934.jpg",
          imageAlt: "Creamy Broccoli Soup",
        },
        {
          id: "3",
          name: "Paneer Kaleji",
          price: "₹480",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-food-table_23-2150857894.jpg",
          imageAlt: "Paneer Kaleji curry",
        },
        {
          id: "4",
          name: "Brownie Sundae",
          price: "₹380",
          imageSrc: "http://img.b2bpic.net/free-photo/slice-chocolate-brownie-with-walnut-vanilla-ice-cream_114579-878.jpg",
          imageAlt: "Decadent Brownie Sundae",
        },
        {
          id: "5",
          name: "Butter Naan",
          price: "₹80",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hands-holding-brush_23-2148734734.jpg",
          imageAlt: "Fluffy Butter Naan",
        },
        {
          id: "6",
          name: "Tandoori Malai Broccoli",
          price: "₹390",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-veggie-dishes-still-life_23-2151160836.jpg",
          imageAlt: "Tandoori Malai Broccoli",
        },
      ]}
      title="Our Exquisite Menu Highlights"
      description="Savor the flavors of North Indian, Asian, and Continental cuisine. Each dish is a culinary masterpiece."
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Biju Kaithavanathara",
          role: "Frequent Diner",
          testimonial: "I booked for 35 people family get together with a set menu of non veg and veg. The experience was fantastic, great food and service!",
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-couple-spend-time-restaurant_1157-20502.jpg",
          imageAlt: "Customer Biju Kaithavanathara",
        },
        {
          id: "2",
          name: "Aisha Sharma",
          role: "Food Enthusiast",
          testimonial: "The rooftop ambiance is simply breathtaking, especially during sunset. Coupled with delicious food, it's an unforgettable experience.",
          imageSrc: "http://img.b2bpic.net/free-photo/sincere-laugh-showing-picture-smartphone-casual-meeting-with-best-friends-restaurant-terrace_8353-10272.jpg",
          imageAlt: "Customer Aisha Sharma",
        },
        {
          id: "3",
          name: "Rajesh Kumar",
          role: "Local Guide",
          testimonial: "A true gem in Sainikpuri! The North Indian dishes are authentic and the service is always impeccable. Highly recommended.",
          imageSrc: "http://img.b2bpic.net/free-photo/people-having-dinner-luxurious-restaurants_23-2151081855.jpg",
          imageAlt: "Customer Rajesh Kumar",
        },
        {
          id: "4",
          name: "Priya Singh",
          role: "Event Planner",
          testimonial: "Our private dining event here was seamless. The staff were attentive, and the food received rave reviews from all our guests.",
          imageSrc: "http://img.b2bpic.net/free-photo/group-friends-cheering-with-wine-glasses-restaurant_23-2150520076.jpg",
          imageAlt: "Customer Priya Singh",
        },
        {
          id: "5",
          name: "Ananya Reddy",
          role: "Blogger",
          testimonial: "From the Apricot Delight to the Paneer Kaleji, every dish was a culinary journey. The White Cashew is a must-visit for food lovers!",
          imageSrc: "http://img.b2bpic.net/free-photo/thoughtful-man-looking-clipboard_107420-84956.jpg",
          imageAlt: "Customer Ananya Reddy",
        },
      ]}
      title="What Our Guests Say"
      description="Hear from our happy customers who experienced the perfect blend of ambiance, taste, and quality."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Zomato",
        "Swiggy",
        "District.in",
        "OpenTable",
        "Resy",
        "Dineout",
        "EazyDiner",
      ]}
      title="Trusted by Leading Platforms"
      description="Book your table with ease through our esteemed reservation partners."
    />
  </div>

  <div id="faqs" data-section="faqs">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "Do you offer outdoor seating?",
          content: "Yes, we have a beautiful rooftop terrace with ample outdoor seating, perfect for enjoying the pleasant ambiance.",
        },
        {
          id: "2",
          title: "What are your operating hours?",
          content: "We are open from 12 PM to 4 PM for lunch and reopen from 7 PM to 11 PM for dinner, seven days a week.",
        },
        {
          id: "3",
          title: "Can I make a reservation online?",
          content: "Absolutely! You can make reservations through Zomato, District.in, or Swiggy. Links are available on our contact page.",
        },
        {
          id: "4",
          title: "Do you have private dining options?",
          content: "Yes, we offer private dining rooms ideal for family gatherings, corporate events, or intimate celebrations. Please contact us for more details.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find answers to common inquiries about reservations, dining, and our services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Plan Your Visit"
      description="Contact us for reservations, private dining inquiries, or any special requests. We look forward to welcoming you."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Phone Number",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Your Message",
        rows: 4,
        required: false,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/pakistan-ladies-evening-light-islamic-places_1142-1055.jpg"
      imageAlt="The White Cashew restaurant entrance"
      mediaAnimation="opacity"
      mediaPosition="right"
      buttonText="Submit Inquiry"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "About Us",
          items: [
            {
              label: "Our Story",
              href: "#about",
            },
            {
              label: "Ambiance",
              href: "#home",
            },
            {
              label: "Reviews",
              href: "#reviews",
            },
          ],
        },
        {
          title: "Menu",
          items: [
            {
              label: "North Indian",
              href: "#menu",
            },
            {
              label: "Asian & Continental",
              href: "#menu",
            },
            {
              label: "Desserts",
              href: "#menu",
            },
          ],
        },
        {
          title: "Services",
          items: [
            {
              label: "Reservations",
              href: "#contact",
            },
            {
              label: "Private Dining",
              href: "#features",
            },
            {
              label: "All You Can Eat",
              href: "#features",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "Location",
              href: "#contact",
            },
            {
              label: "Call Us",
              href: "tel:08328396126",
            },
            {
              label: "Instagram",
              href: "https://www.instagram.com/the_whitecashew",
            },
          ],
        },
      ]}
      bottomLeftText="2024 © The White Cashew. All rights reserved."
      bottomRightText="Designed with passion."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
