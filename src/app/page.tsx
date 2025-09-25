"use client";
import React from "react";
import Header from "./components/header";
import Footer from "./components/footer";
import Button from "./components/button";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-indigo-200 flex flex-col">
      <Header />
      <main className="flex flex-col items-center justify-center p-6 flex-1">
        <h1 className="text-5xl font-bold text-indigo-800 mb-4 text-center">
          Welcome to My Website
        </h1>
        <img
          src="my.jpg"
          alt="Hero Image"
          className="mb-6 rounded-2xl shadow-lg w-[400px] h-[800px] object-cover border-4 border-indigo-400"
        />
        <p className="text-gray-700 text-lg mb-6 text-center max-w-xl">
      Hello, my name is Safeer ahmad tahir. I am a highly motivated and ambitious individual with a strong passion for technology, innovation, and continuous learning. From a young age, I have been fascinated by how things work, especially in the fields of computing, programming, and web development. Over the years, I have dedicated myself to gaining in-depth knowledge and practical experience in modern technologies, frameworks, and tools that drive the digital world today.

I enjoy taking on challenging projects that push me to think critically and creatively. My interests include developing responsive and user-friendly web applications, understanding software architecture, and exploring emerging trends in artificial intelligence and automation. I have a keen eye for detail, which helps me deliver high-quality work while maintaining efficiency and accuracy.

Aside from technical skills, I value teamwork, communication, and leadership. I believe collaboration is the key to achieving great results, and I always strive to learn from others while sharing my own knowledge. I am goal-oriented and persistent, never shying away from tackling complex problems or learning new concepts to improve my expertise.

In addition to my technical pursuits, I have a curious and open-minded personality. I enjoy learning about different cultures, ideas, and perspectives, which helps me adapt quickly and think outside the box. My ultimate aim is to leverage my skills and knowledge to create innovative solutions that make a positive impact on society and contribute to the ever-evolving world of technology.

In summary, I am dedicated, passionate, and constantly evolving—always ready to take on new challenges, embrace opportunities for growth, and leave a meaningful mark in the field I am passionate about.
        </p>
        <Button text="Get Started" />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
