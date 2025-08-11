import React, { useState, useEffect } from "react";
import {
  Navbar,
  NavbarContent,
  NavbarItem,
  Button,
  Avatar,
} from "@nextui-org/react";
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Divider,
  Image,
} from "@nextui-org/react";
import TextTransition, { presets } from "react-text-transition"; // Import a carousel library
import "react-responsive-carousel/lib/styles/carousel.min.css"; 
import { Timeline, TimelineItem, TimelineOppositeContent, TimelineSeparator, TimelineConnector, TimelineDot, TimelineContent } from "@mui/lab";
import AirplanemodeActiveSharpIcon from '@mui/icons-material/AirplanemodeActiveSharp';
import SchoolSharpIcon from '@mui/icons-material/SchoolSharp';
import WorkSharpIcon from '@mui/icons-material/WorkSharp';
import BusinessSharpIcon from '@mui/icons-material/BusinessSharp';
import { Typography } from "@mui/material";
import './../App.css';
import { Routes, Route } from "react-router-dom";
import { Link as Link2 } from "@nextui-org/react";
import FeaturesSection from "../FeaturesSection";

const HomePage: React.FC = () => {
    const WORDS = ["Heritage", "Innovation", "Vision"]; // Words to transition
      const [index, setIndex] = useState(0);
      const [isFollowed, setIsFollowed] = React.useState(false);
      useEffect(() => {
        const intervalId = setInterval(() => {
          setIndex((prevIndex) => (prevIndex + 1) % WORDS.length);
        }, 2000); // Change text every 2 seconds
    
        return () => clearInterval(intervalId); // Cleanup interval
      }, []);
  return (
    <>
    <div style={{ boxShadow: "none", margin: 0, padding: 0, borderBottom: "none" }}>

      {/* Content Layer */}
      <div
        style={{
          position: "relative",
          minHeight: "90vh", // Take full height of the viewport
          display: "flex",
          flexDirection: "row", // Side-by-side layout
          justifyContent: "center", // Center the entire layout horizontally
          alignItems: "center",
          backgroundColor: "#19222b" // Optional padding
        }}
      >
        {/* Text Section */}
        <div
          style={{
            flex: 1,
            textAlign: "left",

            marginLeft: "200px", // Keep the text aligned to the left
          }}
        >
          <h1
            style={{
              fontSize: "3rem",
              fontWeight: "bold",
              margin: 0,
              color: "#e5ded6",
            }}
          >
            Rabat: A Timeless Blend of{" "}
            <span
              style={{
                display: "inline-block",
                color: "#eb5a4e", // Color for the transitioning text
              }}
            >
              <TextTransition
                springConfig={presets.wobbly}
                style={{
                  display: "inline-block",
                }}
              >
                {WORDS[index]}
              </TextTransition>
            </span>
            <h2>Welcome to this journey of exploration</h2>
          </h1>
        </div>
        {/* Image Section */}
        <div
          style={{
            flex: 1, // Allow the image to take up equal space
            display: "flex",
            justifyContent: "flex-start", // Center the image within its section
            alignItems: "center", // Center the image vertically within its section
          }}
        >
          <img
            src="src/assets/hassantour.png" // Replace with your desired image URL
            alt="Rabat"
            style={{
              width: "100%", // Responsive width
              maxWidth: "300px",
              marginRight: "50px",// Optional rounded corners
              objectFit: "cover",
              boxSizing: "border-box",
              marginLeft: "-10px",  // Ensure image scales properly
            }}
          />
        </div>
      </div>

      {/* Welcome Section */}

      <div
        style={{
          backgroundColor: "#e5ded6",
          textAlign: "center",
          padding: "2rem 0",
        }}
      >
        <h1>Explore what the city has to offer!</h1>
        <p className="pidk">Your journey starts here...</p>


        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "flex-start", gap: "20px", marginBottom: "30px", marginTop: "50px" }}>

          {/* Card */}
          <Card className="max-w-[350px] ml-40">
            <CardHeader className="flex gap-3" style={{
              backgroundImage: "url('src/assets/tiles.jpg')", // Replace with your image path
              backgroundSize: "cover", // Ensure the image covers the card
              backgroundPosition: "center", // Center the image
              backgroundRepeat: "no-repeat", // Prevent tiling
              height: "220px", // Adjust the height as needed
              color: "white", // Text color to ensure visibility
            }}
            >
            </CardHeader>
            <CardBody>
              <p className="cardbody">We gathered the most important information about the most elegant city for YOU.
              </p>
            </CardBody>
            <Divider />
            <CardFooter>
              <Link2
                isExternal
                showAnchorIcon
                href="https://github.com/nextui-org/nextui"
              >
                Learn more about our team.
              </Link2>
            </CardFooter>
          </Card>

          {/* Timeline */}
          {/* Timeline */}
          <Timeline position="alternate">
            <TimelineItem>
              <TimelineOppositeContent
                sx={{ m: "auto 0" }}
                align="right"
                variant="body2"
                color="text.secondary"
              >
                Tourism
              </TimelineOppositeContent>
              <TimelineSeparator>
                <TimelineConnector />
                <TimelineDot style={{ color: "#19222b" }}> {/* Icon color */}
                  <AirplanemodeActiveSharpIcon style={{ color: "#19222b" }} /> {/* Icon */}
                </TimelineDot>
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent sx={{ py: "12px", px: 2 }}>
                <Typography variant="h6" component="span" style={{ color: "#eb5a4e" }}>
                  Want to explore?
                </Typography>
                <Typography style={{ color: "#19222b" }}>
                  Discover breathtaking places to visit.
                </Typography>
              </TimelineContent>
            </TimelineItem>
            <TimelineItem>
              <TimelineOppositeContent
                sx={{ m: "auto 0" }}
                align="right"
                variant="body2"
                color="text.secondary"
              >
                Students
              </TimelineOppositeContent>
              <TimelineSeparator>
                <TimelineConnector />
                <TimelineDot style={{ color: "#19222b" }}> {/* Icon color */}
                  <SchoolSharpIcon style={{ color: "#19222b" }} /> {/* Icon */}
                </TimelineDot>
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent sx={{ py: "12px", px: 2 }}>
                <Typography variant="h6" component="span" style={{ color: "#eb5a4e" }}>
                  Want to learn?
                </Typography>
                <Typography style={{ color: "#19222b" }}>
                  Grow your knowledge with valuable resources.
                </Typography>
              </TimelineContent>
            </TimelineItem>
            <TimelineItem>
              <TimelineOppositeContent
                sx={{ m: "auto 0" }}
                align="right"
                variant="body2"
                color="text.secondary"
              >
                Businesses
              </TimelineOppositeContent>
              <TimelineSeparator>
                <TimelineConnector />
                <TimelineDot style={{ color: "#19222b" }}> {/* Icon color */}
                  <WorkSharpIcon style={{ color: "#19222b" }} /> {/* Icon */}
                </TimelineDot>
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent sx={{ py: "12px", px: 2 }}>
                <Typography variant="h6" component="span" style={{ color: "#eb5a4e" }}>
                  Want to grow?
                </Typography>
                <Typography style={{ color: "#19222b" }}>
                  Find opportunities to expand your business.
                </Typography>
              </TimelineContent>
            </TimelineItem>
            <TimelineItem>
              <TimelineOppositeContent
                sx={{ m: "auto 0" }}
                align="right"
                variant="body2"
                color="text.secondary"
              >
                Jobs
              </TimelineOppositeContent>
              <TimelineSeparator>
                <TimelineConnector />
                <TimelineDot style={{ color: "#19222b" }}> {/* Icon color */}
                  <BusinessSharpIcon style={{ color: "#19222b" }} /> {/* Icon */}
                </TimelineDot>
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent sx={{ py: "12px", px: 2 }}>
                <Typography variant="h6" component="span" style={{ color: "#eb5a4e" }}>
                  Want to work?
                </Typography>
                <Typography style={{ color: "#19222b" }}>
                  Explore exciting career opportunities.
                </Typography>
              </TimelineContent>
            </TimelineItem>
          </Timeline>


        </div>
      </div>
      <div style={{ position: "relative", width: "100vw", height: "80vh" }}>
        {/* Background Video */}
        <video
          autoPlay
          muted
          loop
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: -1,
          }}
        >
          <source src="src/assets/videorabat.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Cards Section */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            display: "flex",
            gap: "20px",

          }}
        >
          {/* Card 1 */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              display: "flex",
              gap: "20px",
            }}
          >
            {/* Card 1 */}
            <div
              style={{
                display: "flex",
                gap: "20px",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {/* Card 1 */}
              <Card className="w-[300px] h-[300px]"> {/* Adjusted height */}
                <CardHeader className="justify-between">
                  <div className="flex gap-5">
                    <Avatar
                      isBordered
                      radius="full"
                      size="md"
                      src="https://nextui.org/avatars/avatar-1.png"
                    />
                    <div className="flex flex-col gap-1 items-start justify-center">
                      <h4 className="text-small font-semibold leading-none text-default-600">
                        Zoey Lang
                      </h4>
                      <h5 className="text-small tracking-tight text-default-400">
                        @zoeylang
                      </h5>
                    </div>
                  </div>
                </CardHeader>
                <CardBody className="px-3 py-2 text-small text-default-400">
                  <p>
                    As a student, this website keeps me informed about scholarships, internships, and cultural events in Rabat. It’s the perfect resource to stay connected and make the most of my time here.
                  </p>
                </CardBody>
                <CardFooter className="gap-3">
                  <div className="flex gap-1">
                    <p className="font-semibold text-default-400 text-small">4</p>
                    <p className=" text-default-400 text-small">Following</p>
                  </div>
                  <div className="flex gap-1">
                    <p className="font-semibold text-default-400 text-small">97.1K</p>
                    <p className="text-default-400 text-small">Followers</p>
                  </div>
                </CardFooter>
              </Card>

              {/* Card 2 */}
              <Card className="w-[300px] h-[300px]"> {/* Adjusted height */}
                <CardHeader className="justify-between">
                  <div className="flex gap-5">
                    <Avatar
                      isBordered
                      radius="full"
                      size="md"
                      src="https://nextui.org/avatars/avatar-2.png"
                    />
                    <div className="flex flex-col gap-1 items-start justify-center">
                      <h4 className="text-small font-semibold leading-none text-default-600">
                        Alex White
                      </h4>
                      <h5 className="text-small tracking-tight text-default-400">
                        @alexwhite
                      </h5>
                    </div>
                  </div>
                </CardHeader>
                <CardBody className="px-3 py-2 text-small text-default-400">
                  <p>I use this website to uncover business opportunities in Rabat. It’s packed with insights on industries, investments, and events. It’s an essential tool for anyone looking to grow their ventures in the city.</p>
                </CardBody>
                <CardFooter className="gap-3">
                  <div className="flex gap-1">
                    <p className="font-semibold text-default-400 text-small">10</p>
                    <p className=" text-default-400 text-small">Following</p>
                  </div>
                  <div className="flex gap-1">
                    <p className="font-semibold text-default-400 text-small">120K</p>
                    <p className="text-default-400 text-small">Followers</p>
                  </div>
                </CardFooter>
              </Card>

              {/* Card 3 */}
              <Card className="w-[300px] h-[300px]"> {/* Adjusted height */}
                <CardHeader className="justify-between">
                  <div className="flex gap-5">
                    <Avatar
                      isBordered
                      radius="full"
                      size="md"
                      src="https://nextui.org/avatars/avatar-3.png"
                    />
                    <div className="flex flex-col gap-1 items-start justify-center">
                      <h4 className="text-small font-semibold leading-none text-default-600">
                        Jamie Roe
                      </h4>
                      <h5 className="text-small tracking-tight text-default-400">
                        @jamieroe
                      </h5>
                    </div>
                  </div>
                </CardHeader>
                <CardBody className="px-3 py-2 text-small text-default-400">
                  <p>This website is a game-changer for exploring Rabat. It offers everything from must-visit landmarks to hidden gems, helping me plan my trips effortlessly. The guides and maps make discovering the city’s rich culture an unforgettable experience.</p>
                </CardBody>
                <CardFooter className="gap-3">
                  <div className="flex gap-1">
                    <p className="font-semibold text-default-400 text-small">20</p>
                    <p className=" text-default-400 text-small">Following</p>
                  </div>
                  <div className="flex gap-1">
                    <p className="font-semibold text-default-400 text-small">150K</p>
                    <p className="text-default-400 text-small">Followers</p>
                  </div>
                </CardFooter>
              </Card>
            </div>
          </div>

        </div>
      </div>
      <div style={{ backgroundColor: "#e5ded6", marginTop: "50px" }}>
        <FeaturesSection />
      </div>
    </div>


    <h1 style={{ textAlign: "center", marginBottom: "30px" }}>More than a city...</h1>
    <div className="max-w-[1000px] gap-2 grid grid-cols-12 grid-rows-3 px-8" style={{ backgroundColor: "#e5ded6", width: "100%", marginLeft: "150px", marginRight: "150px", marginBottom: "50px" }}>
      {/* Card 1 */}
      <Card className="col-span-12 sm:col-span-6 h-[200px]"> {/* Adjusted width to col-span-6 */}
        <Image
          removeWrapper
          alt="Card background"
          className="z-0 w-full h-full object-cover"
          src="https://www.story-rabat.com/wp-content/uploads/2024/04/hassan-tower2.webp" />
      </Card>

      {/* Card 2 */}
      <Card className="col-span-12 sm:col-span-6 h-[200px]">
        <Image
          removeWrapper
          alt="Card background"
          className="z-0 w-full h-full object-cover"
          src="https://fspcrabat.ma/wp-content/uploads/2021/07/rabat-old-medina.jpg"
        />
      </Card>

      {/* Card 3 */}
      <Card isFooterBlurred className="w-full h-[200px] col-span-12 sm:col-span-5">
        <Image
          removeWrapper
          alt="Card example background"
          className="z-0 w-full h-full scale-125 -translate-y-6 object-cover"
          src="https://media.istockphoto.com/id/1133193983/photo/view-of-the-harbour-of-rabat-morocco-in-africa.jpg?s=612x612&w=0&k=20&c=dwV1BDlGscfdMv4hIMjGNnITY5mlf-n6cVh6iSK5OzM="
        />
      </Card>

      {/* Card 4 */}
      <Card isFooterBlurred className="w-full h-[200px] col-span-12 sm:col-span-7">
        <Image
          removeWrapper
          alt="Relaxing app background"
          className="z-0 w-full h-full object-cover"
          src="https://industries.ma/wp-content/uploads/2024/10/WhatsApp-Image-2024-10-02-%C3%A0-22.13.06_d39cc169.jpg"
        />
      </Card>

      {/* Card 5 (New) */}
      <Card className="col-span-12 sm:col-span-6 h-[200px]">
        <Image
          removeWrapper
          alt="New Card background"
          className="z-0 w-full h-full object-cover"
          src="https://unsacsurledos.com/wp-content/uploads/2023/11/dormir-rabat.jpg"
        />
      </Card>

      {/* Card 6 (New) */}
      <Card className="col-span-12 sm:col-span-6 h-[200px]">
        <Image
          removeWrapper
          alt="New Card background"
          className="z-0 w-full h-full object-cover"
          src="https://thinkmorocco.com/wp-content/uploads/2020/03/Rabat.jpg"
        />
      </Card>

    </div>
    <div
      style={{
        backgroundColor: "#19222b", // Custom background color
        width: "100%",
        padding: "20px",
        color: "#e5ded6", // Text color
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
      }}
    >
      {/* Centered phrase and button */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <p style={{ fontSize: "20px", fontWeight: "bold", margin: 0 }}>
          Interested in knowing more?
        </p>

        <button
          style={{
            backgroundColor: "#e5ded6",
            color: "#eb5a4e",
            padding: "10px 20px",
            borderRadius: "5px",
            border: "none",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          Sign Up
        </button>
      </div>

      {/* Copyright text */}
      <p
        style={{
          position: "absolute",
          bottom: "5px",
          left: "30px",
          fontSize: "14px",
          color: "#e5ded6",
        }}
      >
        © 2025 IyehIyeh. All Rights Reserved.
      </p>

    </div>



  </>
  );
};

export default HomePage;
