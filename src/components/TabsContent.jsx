import ".//../App.css";

const places = [
  {
    name: "New Delhi ",
    img: "https://jingleholidaybazar.com/images/Red-Fort.jpg",
  },
  {
    name: "Shimla",
    img: "https://jingleholidaybazar.com/images/Shimla1.jpg",
  },
  {
    name: "Agra",
    img: "https://jingleholidaybazar.com/images/Taj-mahal.jpg",
  },
  {
    name: "Kullu and Manali",
    img: "https://jingleholidaybazar.com/images/Manali1-1.jpg",
  },
  {
    name: "Mussoorie and Dehradun ",
    img: "https://jingleholidaybazar.com/images/Mussoorie1.jpg",
  },
  {
    name: "Dalhousie",
    img: "https://jingleholidaybazar.com/images/Khajjiar.jpg",
  },
  {
    name: "Jim Corbett National Park",
    img: "https://jingleholidaybazar.com/images/Jim-Corbett.jpg",
  },
  {
    name: "Amritsar",
    img: "https://jingleholidaybazar.com/images/Jallianwala-Bagh_1000X650_220618.jpg",
  },
];

export const PlacesGrid = () => {
  return (
      <div className="places-grid">
      {places.map((place, index) => (
        <div className="empty-card">
          <div className="place-card" key={index}>
          <img src={place.img} alt={place.name} />
          <div className="place-name">{place.name}</div>
        </div>
      </div>
      ))}
    </div>
  );
};
