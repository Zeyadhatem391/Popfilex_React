import React from "react";
import CategorySlider from "./components/CategorySlider";
import Movies from "./pages/Movies";

const Allmovies = () => {
  return (
    <>
      <Movies />
      <CategorySlider genreId={28} genreName="Action" />
      <CategorySlider genreId={18} genreName="Drama" />
      <CategorySlider genreId={35} genreName="Comedy" />
      <CategorySlider genreId={27} genreName="Horror" />
      {/* <CategorySlider genreId={10749} genreName="Romance" /> */}

    </>
  );
};

export default Allmovies;
