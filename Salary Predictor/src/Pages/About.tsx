import Card from "../components/Card.tsx";
import "../App.css";
import Avatar from "../assets/avatar.png";

function About() {
  return (
    <div className="">
      <div className="row">
        <div className="col-6 offset-3">
          <Card imgSrc={Avatar} title="HipposAreTasty">
            HipposAreTasty is passionate about creating thoughtful, engaging,
            and user-friendly digital experiences. With a focus on creativity,
            problem-solving, and continuous learning, they enjoy building
            projects that are both functional and visually appealing. Whether
            working on web development, experimenting with new ideas, or
            refining existing designs, HipposAreTasty values quality,
            simplicity, and innovation. This space is a reflection of their
            work, interests, and dedication to creating something meaningful.
          </Card>
        </div>
      </div>
    </div>
  );
}

export default About;
