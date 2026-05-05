import { useRef } from "react";
import "./InstagramCarousel.scss";
import img1 from "../assets/png/Screenshot 2026-04-27 at 08-44-50 Instagram 1.png"
import img2 from "../assets/png/Screenshot 2026-04-27 at 08-47-37 Instagram 1.png"
import img3 from "../assets/png/Screenshot 2026-04-27 at 08-53-08 Instagram 1.png"
import img4 from "../assets/png/Screenshot 2026-04-27 at 08-58-01 Instagram 1.png"

const posts = [
  {
    img: img1,
    link: "https://www.instagram.com/suportededomingo/p/DTtW3kcgfwy/"
  },
  {
    img: img2,
    link: "https://www.instagram.com/suportededomingo/p/DNnsYiQO3Ms/"
  },
  {
    img: img3,
    link: "https://www.instagram.com/suportededomingo/reel/DWmTaoTgOd5/"
  },
  {
    img: img4,
    link: "https://instagram.com"
  },
  {
    img: "",
    link: "https://www.instagram.com/suportededomingo/reel/DUZJbO-jbk8/"
  },
  {
    img: "",
    link: "https://www.instagram.com/suportededomingo/p/DT1GAfCkcFJ/"
  },
  {
    img: "",
    link: "https://www.instagram.com/suportededomingo/p/DT1FmikkUQM/"
  },
  {
    img: "",
    link: "https://www.instagram.com/suportededomingo/p/DT1CnudkdCN/"
  }
];

export default function InstagramCarousel() {
  const scrollRef = useRef();

  function scrollLeft() {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  }

  function scrollRight() {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  }

  return (
    <section className="insta-carousel">
      <h3>Explore no Instagram</h3>

      <div className="wrapper">
        <button className="arrow left" onClick={scrollLeft}>
          ◀
        </button>

        <div className="carousel" ref={scrollRef}>
          {posts.map((post, index) => (
            <a
              key={index}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className="card"
            >
              <img src={post.img} alt="post" />
            </a>
          ))}
        </div>

        <button className="arrow right" onClick={scrollRight}>
          ▶
        </button>
      </div>
    </section>
  );

  function scrollRight() {
  const el = scrollRef.current;

  if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 5) {
    // chegou no final → volta pro começo
    el.scrollTo({ left: 0, behavior: "smooth" });
  } else {
    el.scrollBy({ left: 300, behavior: "smooth" });
  }
}

function scrollLeft() {
  const el = scrollRef.current;

  if (el.scrollLeft <= 0) {
    el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
  } else {
    el.scrollBy({ left: -300, behavior: "smooth" });
  }
}
}