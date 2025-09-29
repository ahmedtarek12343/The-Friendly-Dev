import React from "react";
import { Outlet } from "react-router";
import Hero from "../../components/Hero";
const HomeLayout = () => {
  return (
    <>
      <Hero />
      <section className="max-w-7xl py-15 mx-auto">
        <Outlet />
      </section>
    </>
  );
};

export default HomeLayout;
