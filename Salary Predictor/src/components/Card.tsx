interface Props {
  imgSrc: string;
  title: string;

  children: string;
}

function Card({ imgSrc, title, children }: Props) {
  return (
    <div className="card">
      <img
        src={imgSrc}
        className="card-img-top center-block mx-auto d-block"
        alt="HipposAreTasty Avatar"
        style={{
          width: "50%",
          height: "auto",
        }}
      />
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{children}</p>
      </div>
    </div>
  );
}

export default Card;
