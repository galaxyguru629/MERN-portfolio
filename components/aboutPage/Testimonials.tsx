import Testimonial from "../Testimonial";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper";
import { TestimonialData } from "../../types";

export default function Testimonials() {
  const testimonials: TestimonialData[] = [
    {
      id: "1",
      userName: "dfsdf",
      userProfession: "developer",
      quote: "236236262",
      userImage: { url: "https://media.graphassets.com/qevLUPrRMiKULutsoiv6" },
    },
    {
      id: "2",
      userName: "dfsdf",
      userProfession: "developer",
      quote: "236236262",
      userImage: { url: "https://media.graphassets.com/qevLUPrRMiKULutsoiv6" },
    },
    {
      id: "3",
      userName: "dfsdf",
      userProfession: "developer",
      quote: "236236262",
      userImage: { url: "https://media.graphassets.com/qevLUPrRMiKULutsoiv6" },
    },
  ];

  return (
    <div className="testimonials">
      <Swiper pagination={true} modules={[Pagination]}>
        {testimonials.map((t) => (
          <SwiperSlide key={t.id}>
            <Testimonial testimonial={t} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
