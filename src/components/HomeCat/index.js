import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

function HomeCat() {
  const categories = [

    {
      name: "Electronics",
      bg: "#feefea",
      img: "https://images.pexels.com/photos/3945650/pexels-photo-3945650.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
   
    {
      name: "Home & Kitchen",
      bg: "#fff3ff",
      img: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      name: "Snacks & Beverages",
      bg: "#f2fce4",
      img: "https://images.pexels.com/photos/10273540/pexels-photo-10273540.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      name: "Baby Care",
      bg: "#feefea",
      img: "https://images.pexels.com/photos/3875225/pexels-photo-3875225.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      name: "Pet Supplies",
      bg: "#fffceb",
      img: "https://images.pexels.com/photos/5731862/pexels-photo-5731862.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      name: "Gifts & Stationery",
      bg: "#ecffec",
      img: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      name: "Sports & Fitness",
      bg: "#feefea",
      img: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
  ];

  return (
    <section className="homeCat">
      <div className="container">
        <h3 className="mb-4 hd">Featured Categories</h3>

        <Swiper
          slidesPerView={6}
          spaceBetween={12}
          navigation={true}
          modules={[Navigation]}
          slidesPerGroup={3}
          className="homeCatSlider"
          breakpoints={{
            320: { slidesPerView: 2 },
            576: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            992: { slidesPerView: 6 },
          }}
        >
          {categories.map((item, index) => (
            <SwiperSlide key={index}>
              <div
                className="item text-center cursor"
                style={{ background: item.bg, borderRadius: "12px", padding: "10px" }}
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-100"
                  style={{ borderRadius: "10px", marginBottom: "8px" }}
                />
                <h2 style={{ fontSize: "14px", margin: 0 }}>{item.name}</h2>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default HomeCat;
