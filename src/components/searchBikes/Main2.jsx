import React, { useState } from "react";
import HeroSection2 from "./HeroSection2";
import RecentBikes from "./RecentBikes";

const Main2 = () => {
  const [searchText, setSearchText] = useState("");

  return (
    <>
      {/* Search hero se upar aa raha hai */}
      <HeroSection2 onSearch={setSearchText} />

      {/* Search yahan filter karega */}
      <RecentBikes search={searchText} />
    </>
  );
};

export default Main2;
