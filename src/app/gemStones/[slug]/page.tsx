"use client";
import { Heart, ShoppingCart, Phone } from 'lucide-react';
import Image from 'next/image';

type GemStonePageProps = {
  params: {
    slug: string;
  };
};

export default function GemStonePage({ params }: GemStonePageProps) {
  const { slug } = params;

  // Capitalize the first letter of the slug for display
  const stoneName = slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, ' ');

  const products = [
    {
      name: "Yellow Sapphire",
      origin: "Ceylon",
      price: "₹ 15,000",
      image: "/images/categories/yellowsaphire.jpg",
    },
    {
        name: "Ruby",
        origin: "Burma",
        price: "₹ 25,000",
        image: "/images/categories/ruby.jpg",
      },
      {
        name: "Blue Sapphire",
        origin: "Kashmir",
        price: "₹ 50,000",
        image: "/images/categories/bluesapphire.jpg",
      },
      {
        name: "Emerald",
        origin: "Zambia",
        price: "₹ 30,000",
        image: "/images/categories/amethyst.jpg",
      },
  ];

  return (
    <>
      <style jsx>{`
        .lato-font {
          font-family: 'Lato', sans-serif;
        }
        .page-background {
          background-color: #f9f9f9;
        }
        .breadcrumb a {
          text-decoration: none;
          color: inherit;
        }
        .breadcrumb a:hover {
          text-decoration: underline;
        }
        .nav-menu a {
            margin-right: 20px;
            font-weight: bold;
            text-transform: uppercase;
            color: #333;
            text-decoration: none;
            padding-bottom: 5px;
            border-bottom: 2px solid transparent;
            transition: border-color 0.3s;
        }
        .nav-menu a:hover {
            border-color: #f00;
        }
        .image-cluster {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
            gap: 10px;
        }
        .fab {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background-color: red;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
          z-index: 1000;
        }
        .product-card {
            border: 1px solid #eee;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            position: relative;
        }
        .product-card .icons {
            position: absolute;
            bottom: 10px;
            left: 10px;
            right: 10px;
            display: flex;
            justify-content: space-between;
        }
      `}</style>
      <div className="lato-font page-background min-h-screen p-8">
        <div className="container mx-auto flex flex-col md:flex-row gap-8">
          {/* Left Column */}
          <div className="w-full md:w-8/12">
            <p className="breadcrumb text-gray-600">
              <a href="/">Home</a> / <a href="#">Precious Gemstone</a> / {stoneName}
            </p>
            <h1 className="text-4xl font-bold my-4">{stoneName}</h1>
            <hr className="border-gray-300" />
            <p className="my-6 text-gray-700">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
            <nav className="nav-menu my-8">
              <a href="#">Astrological Benefits</a>
              <a href="#">Health Benefits</a>
              <a href="#">About</a>
              <a href="#">Quality Standards</a>
              <a href="#">Types and Origin</a>
            </nav>
          </div>

          {/* Right Column */}
          <div className="w-full md:w-4/12">
            <div className="image-cluster">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="w-full h-24 bg-yellow-200 rounded-lg overflow-hidden">
                   <Image src="/images/categories/yellowsaphire.jpg" alt="placeholder" width={100} height={100} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* More Collections Section */}
        <div className="container mx-auto mt-16">
            <h2 className="text-3xl font-bold text-center mb-8">More Collections to Buy</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {products.map(product => (
                    <div key={product.name} className="product-card">
                        <Image src={product.image} alt={product.name} width={300} height={200} className="w-full h-48 object-cover"/>
                        <div className="p-4">
                            <h3 className="font-bold text-lg">{product.name}</h3>
                            <p className="text-gray-600">Origin: {product.origin}</p>
                            <p className="text-red-600 font-bold mt-2">{product.price}</p>
                        </div>
                        <div className="icons">
                            <Heart className="text-gray-500 hover:text-red-500 cursor-pointer" />
                            <ShoppingCart className="text-gray-500 hover:text-green-500 cursor-pointer" />
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Floating Action Button */}
        <div className="fab">
          <Phone color="white" size={28} />
        </div>
      </div>
    </>
  );
}