import React from "react";
import "./GigCard.css";
import { Link } from "react-router-dom";
import newRequest from "../../utils/newRequest";
import { useQuery } from "@tanstack/react-query";

const GigCard = ({ item }) => {


const {isLoading, error, data, refetch} = useQuery({
  queryFn: () => newRequest(`/users/${item.userId}`)
  .then(res => res.data)
})
console.log(data);


  return (
    <Link to="/gig/123" className="link">
      <div className="gigCard">
        <img src={item.cover} alt="" />
        <div className="info">

          {
            isLoading ? "loading" : error ? "something went wrong" : (
              <div className="user">
                <img src={item.img || "/img/noavatar.jpg"} alt="" />
                <span>{data.username}</span>
              </div>

            )
          }

          <div className="user">
            <img src={item.img || "/img/noavatar.jpg"} alt="" />
            <span>{item.username}</span>
          </div>


          <p>{item.desc}</p>
          <div className="star">
            <img src="./img/star.png" alt="" />
            <span>{
              !isNaN(item.totalStars/item.starNumber) && Math.round(item.totalStars/item.starNumber)
              }</span>
          </div>
        </div>
        <hr />
        <div className="detail">
          <img src="./img/heart.png" alt="" />
          <div className="price">
            <span>STARTING AT</span>
            <h2>
              $ {item.price}
              {/* <sup>99</sup> */}
            </h2>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default GigCard;
