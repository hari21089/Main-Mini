import React from "react";
import { Carousel } from "react-bootstrap";

const CarouselSlider = () => {
  return (
    <div className="container mt-4"  >
      <Carousel>

        <Carousel.Item>
          <img
            className="d-block "
            src="https://assets-global.website-files.com/629997f37bd997702e98c3b9/6554a06cdcd486bcf5e43fe8_Roundtable%20Meeting.png"
            alt="Slide 1"  width={1000} height={400} 
          />
          <Carousel.Caption>
            <h3></h3>
            <p><b>Front End Developer Team</b></p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block "
            src="https://watermark.lovepik.com/photo/20211130/large/lovepik-business-elite-group-discussion-picture_501266749.jpg"
            alt="Slide 2"  width={1000} height={400}
          />
          <Carousel.Caption>
            <h3></h3>
            <p><b>Backend Developer Team</b></p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block " 
            src="https://rare-gallery.com/uploads/posts/508291-business-chef.jpg"
            alt="Slide 3" width={1000} height={400}
          />
          <Carousel.Caption>
            <p><b>Testing</b></p>
          </Carousel.Caption>
        </Carousel.Item>
           <Carousel.Item>
          <img
            className="d-block "
            src="http://1.bp.blogspot.com/-_05IjZVuG5k/VgpkOtdw3TI/AAAAAAAABJE/4lyKWlwnft8/s1600/discussion.jpg"
            alt="Slide 1"  width={1000} height={400} 
          />
          <Carousel.Caption>
            <p><b>Trainers</b></p>
          </Carousel.Caption>
        </Carousel.Item>
           <Carousel.Item>
          <img
            className="d-block "
            src="https://img.freepik.com/premium-photo/happy-employees-sitting-desk_160672-8170.jpg"
            alt="Slide 1"  width={1000} height={400} 
          />
          <Carousel.Caption>
           <p><b>Junior Developer </b></p>
          </Carousel.Caption>
        </Carousel.Item>
           <Carousel.Item>
          <img
            className="d-block "
            src="https://img.freepik.com/premium-photo/group-indian-businessmen-corporate-people-standing-photo_466689-96060.jpg"
            alt="Slide 1"  width={1000} height={400} 
          />
          <Carousel.Caption>
            <p><b>Overall Team Members</b></p>
          </Carousel.Caption>
        </Carousel.Item>

      </Carousel>
    </div>
  );
};

export default CarouselSlider;
