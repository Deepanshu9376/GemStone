import EmblaCarousel from "./components/Carousel";
import CategoryGrid from "./components/CategoryGrid";
import Image from "next/image";
import { Phone, MessageSquare } from "lucide-react";
import Accordion from "./components/accordion";

export default function Home() {
  const SLIDES = [
    {
      src: "/images/carousel/1.jpg",
      alt: "Beautiful gemstone jewelry",
    },
    {
      src: "/images/carousel/2.jpg",
      alt: "Exquisite diamond ring",
    },
    {
      src: "/images/carousel/3.jpg",
      alt: "Elegant pearl necklace",
    },
    {
      src: "/images/carousel/4.jpg",
      alt: "Handcrafted sapphire earrings",
    },
    {
      src: "/images/carousel/5.jpg",
      alt: "Luxury gold bracelet",
    },
  ];
  const OPTIONS = { loop: true };

  const categories = [
    {
      name: "Ruby",
      image: "/images/categories/ruby.jpg",
      slug: "ruby",
    },
    {
      name: "Blue Sapphire",
      image: "/images/categories/bluesapphire.jpg",
      slug: "blue-sapphire",
    },
    {
      name: "Yellow Sapphire",
      image: "/images/categories/yellowsaphire.jpg",
      slug: "yellow-sapphire",
    },
    {
      name: "Cats Eye",
      image: "/images/categories/catseye.jpg",
      slug: "cats-eye",
    },
    {
      name: "Pearl",
      image: "/images/categories/pearl.png",
      slug: "pearl",
    },
    {
      name: "Hessonite",
      image: "/images/categories/hessonite.png",
      slug: "hessonite",
    },
    {
      name: "Red Coral",
      image: "/images/categories/redcoral.jpg",
      slug: "red-coral",
    },
    {
      name: "Elorra",
      image: "/images/categories/elorra.jpg",
      slug: "elorra",
    },
  ];

  const subCategories = [
    {
      name: "Amethyst",
      image: "/images/categories/amethyst.jpg",
      slug: "amethyst",
    },
    {
      name: "Opal",
      image: "/images/categories/opal.jpg",
      slug: "opal",
    },
    {
      name: "Peridot",
      image: "/images/categories/peridot.jpg",
      slug: "peridot",
    },
    {
      name: "Aquamarine",
      image: "/images/categories/aquamarine.jpg",
      slug: "aquamarine",
    },
    {
      name: "Moon Stone",
      image: "/images/categories/moonstone.jpg",
      slug: "moonstone",
    },
    {
      name: "Tourmaline",
      image: "/images/categories/tourmaline.png",
      slug: "tourmaline",
    },
    {
      name: "Garnet",
      image: "/images/categories/garnet.png",
      slug: "red-coral",
    },
    {
      name: "Turquoise",
      image: "/images/categories/turqoise.jpg",
      slug: "turquoise",
    },
  ];

  const features = [
    {
      icon: "/images/quality.png", // Replace with actual path to your icon if it's an image
      alt: "32 Years of Excellence icon",
      text: "32 Years of Excellence",
    },
    {
      icon: "/images/check.png", // Replace with actual path
      alt: "Ethically Sourced icon",
      text: "Ethically Sourced",
    },
    {
      icon: "/images/rating.png", // Replace with actual path
      alt: "100k+ Satisfied Customers icon",
      text: "100k+ Satisfied Customers",
    },
    {
      icon: "/images/fast.png", // Replace with actual path
      alt: "Worldwide Shipping icon",
      text: "Worldwide Shipping",
    },
    {
      icon: "/images/payment.png", // Replace with actual path
      alt: "100% Secure Payment icon",
      text: "100% Secure Payment",
    },
    {
      icon: "/images/necklace.png", // Replace with actual path
      alt: "Custom-Made Jewelry icon",
      text: "Custom-Made Jewelry",
    },
  ];

  const uniqueSellingPoints = [
    {
      icon: "/images/badge.png", // Replace with actual path
      alt: "Certified Quality icon",
      title: "Certified Quality",
      description:
        "All our gemstones are certified for authenticity, ensuring unmatched quality.",
    },
    {
      icon: "/images/business-award.png", // Replace with actual path
      alt: "Expertise icon",
      title: "Expertise",
      description:
        "Our team of gemologists ensures each stone meets our high standards.",
    },
    {
      icon: "/images/support.png", // Replace with actual path
      alt: "Customer Service icon",
      title: "Customer Service",
      description:
        "We are committed to providing personalized and exceptional customer support.",
    },
  ];

  const faqItems = [
    {
      title: "1. What Are Gemstones?",
      content:
        "Gemstones are naturally occurring minerals, rocks, or organic materials that are cut, polished, and used to make jewelry or other adornments. They are valued for their beauty, durability, and rarity.",
    },
    {
      title: "2. Why Buy Gemstones Online?",
      content:
        "Buying gemstones online offers convenience, a wider selection, and often more competitive prices compared to traditional brick-and-mortar stores. Reputable online sellers provide certification and detailed information.",
    },
    {
      title: "3. How Can I Ensure The Authenticity Of Your Gemstones?",
      content:
        "All our gemstones come with a government-approved laboratory certificate, ensuring their authenticity and quality. We adhere to strict ethical sourcing practices.",
    },
    {
      title: "4. Why Should You Wear Gemstones?",
      content:
        "Beyond their aesthetic appeal, many believe gemstones possess astrological and healing properties that can influence well-being, luck, and personal growth.",
    },
    {
      title: "5. What If I Have Questions About A Specific Gemstone?",
      content:
        "Our team of expert gemologists is available to answer all your questions. Feel free to contact us via phone or WhatsApp for personalized assistance.",
    },
    {
      title: "6. What Should I Consider When Choosing A Gemstone Online?",
      content:
        "Consider the 4 Cs (Carat, Cut, Color, Clarity), the gemstone's origin, treatment, and its certification. Also, think about your personal preference and astrological needs.",
    },
    {
      title: "7. What Is The History Of Gemstones?",
      content:
        "Gemstones have been cherished throughout history by various civilizations for their beauty, spiritual significance, and as symbols of power and wealth.",
    },
    {
      title: "8. Which Is The Best Gem Site?",
      content:
        "Elora Gems is considered one of India's most trusted online gemstone sellers, with over 32 years of experience and a commitment to quality and authenticity.",
    },
  ];
  
  return (
    <>
      <section className="w-full">
        <EmblaCarousel slides={SLIDES} options={OPTIONS} />
      </section>

      <section className="container mx-auto px-4 py-10 md:py-12">
        <div className="flex flex-col items-center gap-4 text-center">
          <h1 className="text-2xl font-bold leading-tight tracking-tighter text-red-600 sm:text-2xl">
            Buy Original Gemstones Online in India
          </h1>
          <p className="max-w-[700px] text-md text-muted-foreground">
            Elora Gems is one of the most trusted online gemstone sellers in
            India, with over 32 years of experience in the gemstone industry. We
            sell 100% natural, original gemstones that are carefully handpicked
            for their beauty, quality, and authenticity. Our online store is
            your reliable destination to buy rare, precious, and semi-precious
            gemstones online. We also offer birthstones and Rudraksha beads,
            ensuring authenticity and quality to meet your spiritual and
            astrological needs. We deliver certified gemstones throughout India
            and worldwide. Buy gemstones online from India’s leading online
            gemstone store, offering a wide range of government-certified stones
            at the most affordable prices.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-10 md:py-12">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="inline-flex flex-col items-center">
            <h1 className="text-2xl font-bold leading-tight tracking-tighter text-gray-800 sm:text-2xl">
              Popular Precious Gemstones Categories
            </h1>
            <div className="mt-4 h-1 w-101 bg-red-500" />
          </div>
          <p className="max-w-[700px] text-md text-muted-foreground">
            Explore our range of precious gemstones, known for their exceptional
            brilliance and rarity. Our collection includes certified stones such
            as:{" "}
          </p>
          <CategoryGrid categories={categories} />
        </div>
      </section>

      <section className="container mx-auto px-4 py-10 md:py-12">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="inline-flex flex-col items-center">
            <h1 className="text-2xl font-bold leading-tight tracking-tighter text-gray-800 sm:text-2xl">
              Our Best Selling Semi-Precious Gemstones
            </h1>
            <div className="mt-4 h-1 w-110 bg-red-500" />
          </div>
          <p className="max-w-[700px] text-md text-muted-foreground">
            Our selection of semi-precious gemstones provides an affordable and
            colorful addition to any jewelry collection. These gemstones are
            ideal for creating personalized pieces with diverse colors and
            unique properties. Whether you’re designing a statement piece or a
            meaningful gift, buy gemstone online from Elora Gems and discover an
            exclusive range of vibrant, high-quality stones to suit every style
            and occasion. Some popular choices include:
          </p>
          <CategoryGrid categories={subCategories} />
        </div>
      </section>

      <section className="container mx-auto px-4 py-10 md:py-12">
        <div className="flex flex-col items-center gap-8 md:flex-row md:gap-12">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex flex-col items-center md:items-start">
              <h1 className="text-2xl font-bold leading-tight tracking-tighter text-gray-800 sm:text-3xl">
                Elora Gems - Company Profile
              </h1>
              <div className="mt-4 h-1 w-32 bg-red-500" />
            </div>
            <div className="mt-6 space-y-4">
              <p className="max-w-[600px] text-md text-muted-foreground">
                India has a rich history of gemstone artistry, and now you can
                experience this heritage from the comfort of your home. Elora
                Gems is more than just an online gemstone store; we are a
                passionate team dedicated to sharing the magic of gemstones. We
                sell the finest selection of loose, rare, precious, and
                semi-precious gemstones online. We ensure that each piece in our
                collection is as unique and exquisite as the person who wears
                it.
              </p>
              <p className="max-w-[600px] text-md text-muted-foreground">
                Over 32 years, Elora Gems has built a reputation for delivering
                the best quality gemstones to customers worldwide. Our website
                reflects the latest international gold rate, which are updated
                daily. Our commitment to excellence and customer satisfaction
                has earned us a loyal clientele, supported by numerous positive
                reviews.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center md:justify-start">
              <a
                href="tel:+910000000000"
                className="inline-flex w-full items-center justify-center rounded-md bg-red-600 px-6 py-3 text-base font-medium text-white shadow-sm transition-colors hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 sm:w-auto"
              >
                <Phone className="mr-2 h-5 w-5" />
                Call Now
              </a>
              <a
                href="https://wa.me/910000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-md bg-green-600 px-6 py-3 text-base font-medium text-white shadow-sm transition-colors hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 sm:w-auto"
              >
                <MessageSquare className="mr-2 h-5 w-5" />
                WhatsApp
              </a>
            </div>
          </div>
          <div className="hidden flex-shrink-0 md:block">
            <Image
              src="/images/company-profile.jpg"
              alt="Elora Gems storefront"
              width={500}
              height={500}
              className="rounded-lg object-cover shadow-lg"
            />
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-10 md:py-12">
        <div className="grid grid-cols-2 gap-y-8 gap-x-4 sm:grid-cols-3 lg:grid-cols-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-2"
            >
              <div className="relative w-16 h-16 mb-3">
                {/* The red circles from the image can be created with a div and absolute positioning or a background image */}
                <div className="absolute -top-1 -right-1 w-12 h-12 bg-red-100 rounded-full opacity-75 animate-pulse"></div>
                <div className="absolute top-0 right-0 w-10 h-10 bg-red-200 rounded-full opacity-75"></div>
                <Image
                  src={feature.icon}
                  alt={feature.alt}
                  width={64}
                  height={64}
                  className="relative z-10"
                />
              </div>
              <p className="text-sm font-medium text-gray-700">
                {feature.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 py-10 md:py-12">
        <div className="flex flex-col items-center gap-4 text-left">
          <div className="inline-flex flex-col items-left">
            <h1 className="text-2xl font-bold leading-tight tracking-tighter text-gray-800 sm:text-2xl">
              Buy Natural Gemstones Online at the Best Prices in India
            </h1>
            <div className="mt-4 h-1 w-110 bg-red-500" />
          </div>
          <h2 className=" mt-4 text-xl font leading-tight tracking-tighter text-gray-800 sm:text-2xl">
            Certified Precious & Semi-precious Gemstones
          </h2>
          <p className="max-w-[700px] text-md text-muted-foreground">
            Welcome to Elora Gems, your ultimate destination to buy gemstone
            online, offering 100% original and natural stones. Gemstones are
            believed to remove negative energy related to zodiac signs.
            Different gemstones are associated with each zodiac sign and are
            thought to bring positive benefits. There are many types of
            gemstones, classified as precious (like Rubies, Sapphires, and
            Emeralds) and semi-precious. This classification dates back to
            ancient times, based on the rarity and quality of the stones.{" "}
          </p>
          <h2 className=" mt-4 text-xl font leading-tight tracking-tighter text-gray-800 sm:text-2xl">
            Natural, Unheated, LAB Tested Gemstones
          </h2>
          <p className="max-w-[700px] text-md text-muted-foreground">
            If you're looking for birthstones , Rashi gemstones, or astrological
            gemstones, Elora Gems is your one-stop solution. We also provide
            affordable loose gemstones, perfect for jewelry or astrological
            purposes. Our natural, unheated gems are lab-tested and certified by
            recognized government gemological laboratories, giving you peace of
            mind with every online purchase. We offer lab approved gemstones for
            sale and strive to be your trusted source to purchase original loose
            gemstones online.
          </p>
          <h2 className=" mt-4 text-xl font leading-tight tracking-tighter text-gray-800 sm:text-2xl">
            Worldwide Shipping
          </h2>
          <p className="max-w-[700px] text-md text-muted-foreground">
            We make sure that everyone has access to buy our premium quality
            gemstones by shipping them throughout India and globally. Whether
            you're purchasing stones for personal use or astrological benefits,
            Elora Gems offers a wide range of Vedic and astrological gemstones
            for men and women, all backed by our trusted certification. When it
            comes to gemstone online buying, we prioritize your peace of mind.
            Our secure payment gateway and transparent policies guarantee a safe
            purchasing process. Whether you're buying for investment, personal
            adornment, or a special gift, our expert team is here to assist you
            at every step.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-10 md:py-12">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="inline-flex flex-col items-center">
            <h1 className="text-2xl font-bold leading-tight tracking-tighter text-gray-800 sm:text-2xl">
              Find Your Perfect Loose Gemstone Online at Elora Gems
            </h1>
            <div className="mt-4 h-1 w-110 bg-red-500" />
          </div>
          <p className="max-w-[700px] text-md text-muted-foreground">
            Shop 100% original, gemological-certified gemstones at Elora Gems,
            where quality and authenticity are guaranteed. We provide
            certification and detailed information about each gemstone's origin,
            cut, clarity, and carat weight. With detailed descriptions,
            high-resolution images, and expert guidance, you can make informed
            decisions and find the gemstone that speaks to your heart.
          </p>
          <p className="max-w-[700px] text-md text-muted-foreground">
            When you buy gemstones online from us, you can trust in the
            authenticity and value of your purchase. Our expert gemologists
            verify each stone's quality, ensuring that you receive a product
            that meets your expectations. Elora Gems is the trusted gemstone
            store to buy genuine, 100% natural loose gemstones and jewellery
            online at the lowest costs.
          </p>
        </div>
      </section>

       <section className="container mx-auto px-4 py-10 md:py-12">
        <div className="flex flex-col items-center gap-8 text-center">
          <h2 className="text-3xl font-bold leading-tight tracking-tighter text-black-600 sm:text-4xl">
            What Makes <p className="text-red-600">Elora Gems Unique?</p> 
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {uniqueSellingPoints.map((usp, index) => (
              <div key={index} className="flex flex-col items-center bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <div className="bg-red-600 p-4 rounded-md mb-4">
                  <Image
                    src={usp.icon}
                    alt={usp.alt}
                    width={48}
                    height={48}
                    className="brightness-0 invert"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{usp.title}</h3>
                <p className="text-muted-foreground">{usp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

       <section className="container mx-auto px-4 py-10 md:py-12">
        <div className="flex flex-col items-center gap-8 text-center">
          <h2 className="text-3xl font-bold leading-tight tracking-tighter text-gray-800 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <div className="w-full max-w-6xl grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
            {faqItems.map((item, index) => (
              <Accordion key={index} title={item.title} content={item.content} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
