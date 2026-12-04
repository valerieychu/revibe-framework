import * as React from "react";
import Header from "../components/header.js";
import Home from "./home.js";
import Footer from "../components/footer.js";
import "../styles/global.less";
import "@fontsource/open-sans";

const IndexPage = () => {
  return (
    <div className="dark-mode">
      <>
        <div className="page-container">
          <Header />
          <main>
            <Home />
          </main>
          <Footer />
        </div>
      </>
    </div>
  );
};

export default IndexPage;

export const Head = () => <title>Home Page</title>;
