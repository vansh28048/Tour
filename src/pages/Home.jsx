import React from "react";
import { Card } from "../components/Card";
import { Text } from "../components/Text";
import { ImageCollage } from "../components/ImageCollage";
import { TourPackage } from "../components/TourPackage";
import { TourPackage2 } from "../components/TourPackage2";
import { Tabs } from "../components/Tabs";
import { Carousal } from "../components/Carousal";
import { FaHouseChimney } from "react-icons/fa6";
import { FaBed } from "react-icons/fa";
import { GiAirplaneDeparture } from "react-icons/gi";

export const Home = () => {
  return (
    <>
      <div>
        {/* <img
          className="image"
          src="https://jingleholidaybazar.com/images/akshardham-temple.webp"
        /> */}
        <Carousal />
        <div>
          <Text
            title="OUR SERVICES"
            description="At Jingle Holiday Bazar, we are committed to ensuring that you save
            on every trip and every holiday booking you make with us by
            bringing to you the best price deals; be it flights, tours or
            hotels. Our unique budget"
          />
        </div>
        <div className="card-container">
          <Card
            icon={<FaHouseChimney />}
            title="Jingle Holiday Bazar Homestays"
            description="Jingle Holiday Bazar.com ventured into Homestays in India in 2015, and is providing great homestay experiences to its customers as well as benefits to its hosts. If you are looking for a holiday with a difference, want to closely savour the local flavours of a place, and prefer the comforts of a homely environment,Jingle Holiday Bazar Homestays is the answer.Jingle Holiday Bazar already has over 3500 homestay properties and is expanding fast. It has a stronghold in South India and across most hill stations of North India, with these places providing unique homestay experiences to customers. Some of its most popular homestay destinations are Goa, Manali, Shimla, Coorg, Wayanad, among other places."
            info="Book Villas, Apartments and Resorts"
          />
          <Card
            icon={<FaBed />}
            title="Jingle Holiday Bazar Hotels"
            description="We are back in the post-pandemic world with a bouquet of hotels across Indian cities ranging from leisure to business ones with a new outlook. Jingle Holiday Bazar who has always been on the forefront of assuring a comfortable stay which is a bang for your bucks, is offering you online hotel booking that guarantees you hygienic, sanitised rooms across hotels in India. Explore a raft of interesting features such as Clean Pass stays, travel again offers and long stay discounts encouraging you to travel again, make your hotel booking while keeping your anxieties at bay."
            info="Book Hotels with Jingle Holiday Bazar.com"
          />
          <Card
            icon={<GiAirplaneDeparture />}
            title="Hotel Deals"
            description="Purchasing flight tickets and confirming your flight booking is the key aspect of planning a trip. Now whether you are travelling for business or on leisure, you cannot make an itinerary until you have first and foremost booked your flights. Procuring an air ticket is a mandatory first step once your travel plans are confirmed. It feels as though half the job is done the moment you secure confirmed flight ticket booking in your hand. The entire activity of searching air connectivity between two cities, checking the schedule of the flight and zeroing in on one that's most convenient to you can feel like a lot of work especially if you are in a hurry to book your flights."
            info="Why to book Flights Online with Jingle Holiday Bazar.com"
          />
        </div>
        <div>
          <Text
            title="POPULAR DESTINATION IN INDIA"
            description="India is a vibrant land of startling contrasts where both the traditional and modern worlds meet.The world's seventh largest nation by area and the second largest in terms of population, India boasts a rich heritage that's the result of centuries of different cultures and religions leaving their mark"
          />
        </div>
        <ImageCollage
          src="https://jingleholidaybazar.com/images/Jallianwala-Bagh_1000X650_220618.jpg"
          alt="Amritsar, Punjab"
          span="Amritsar, Punjab"
          src2="https://jingleholidaybazar.com/images/Gangtok.jpg"
          alt2="Gangtok, Sikkim"
          span2="Gangtok, Sikkim"
          src3="https://jingleholidaybazar.com/images/Taj-mahal.jpg"
          alt3="Agra Uttar Pradesh"
          span3="Agra Uttar Pradesh"
        />

        <Text
          title="POPULAR DESTINATION INTERNATIONAL"
          description="Mother Earth along with mankind have co-created some of the most spectacular places on this planet.From sprawling cities to spectacular national parks, it is hard to keep your bucket list stagnant. Keeping in mind iconic attractions, culture, food and ease of travel, these are the best places in the world to visit!"
        />
        <div className="collbtn" >
          <ImageCollage
            src="https://jingleholidaybazar.com/images/DUBAI1.jpg"
            alt="DUBAI"
            span="DUBAI"
            src2="https://jingleholidaybazar.com/images/caption.jpg"
            alt2="SYDNEY"
            span2="SYDNEY"
            src3="https://jingleholidaybazar.com/images/download%20(8).jpg"
            alt3="SINGAPORE"
            span3="SINGAPORE"
          />
          <button className="my-button">All Destinations</button>
        </div>
        <Text
          title="FEATURED TOURS IN INDIA"
          description="India is a vibrant land of startling contrasts where both the traditional and modern worlds meet. The world's seventh largest tourist nation by area and the second largest in terms of population"
        />
        <TourPackage />
        <Text
          title="Gallery"
          description="At Jingle Holiday Bazar All Over India Destination Gallery"
        />
        <Tabs />
        <Text
          title="POPULAR HOTELS"
          description="At Jingle Holiday Bazar Brovide Best Hotel facilty National And International"
        />
        <TourPackage2 />
      </div>
    </>
  );
};