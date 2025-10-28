import React from 'react';

const Slider = () => {
  return (
    <div className="carousel lg:w-full">
      <div id="slide1" className="carousel-item relative w-full">
        <img
          src="https://i.ibb.co.com/xKsW7nCg/pexels-buro-millennial-636760-1438081.jpg"
          className="w-full h-[650px]"/>
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide4" className="btn btn-circle">❮</a>
          <a href="#slide2" className="btn btn-circle">❯</a>
        </div>
      </div>
      <div id="slide2" className="carousel-item relative w-full">
        <img
          src="https://i.ibb.co.com/21X6HV7s/pexels-cottonbro-5053851.jpg"
          className="w-full h-[650px]" />
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide1" className="btn btn-circle">❮</a>
          <a href="#slide3" className="btn btn-circle">❯</a>
        </div>
      </div>
      <div id="slide3" className="carousel-item relative w-full">
        <img
          src="https://i.ibb.co.com/V0Yt2ZT0/pexels-karolina-grabowska-6256073.jpg"
          className="w-full h-[650px]" />
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide2" className="btn btn-circle">❮</a>
          <a href="#slide4" className="btn btn-circle">❯</a>
        </div>
      </div>
      <div id="slide4" className="carousel-item relative w-full">
        <img
          src="https://i.ibb.co.com/V0zz0WnH/pexels-mart-production-7162932.jpg"
          className="w-full h-[650px]" />
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide3" className="btn btn-circle">❮</a>
          <a href="#slide1" className="btn btn-circle">❯</a>
        </div>
      </div>
    </div>
  );
};

export default Slider;