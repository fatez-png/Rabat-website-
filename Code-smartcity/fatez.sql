-- phpMyAdmin SQL Dump
-- version 5.1.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Jan 23, 2025 at 02:40 PM
-- Server version: 5.7.36
-- PHP Version: 7.4.26

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `fatez`
--

-- --------------------------------------------------------

--
-- Table structure for table `businesses`
--

DROP TABLE IF EXISTS `businesses`;
CREATE TABLE IF NOT EXISTS `businesses` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `description` varchar(255) NOT NULL,
  `image_url` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `type` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `businesses`
--

INSERT INTO `businesses` (`id`, `description`, `image_url`, `name`, `type`) VALUES
(3, 'a', 'https://img.freepik.com/free-photo/industrial-designers-working-3d-model_23-2149370151.jpg', 'Rabat Business Center', 'Business Center'),
(4, 'aa', 'aa', 'aaa', 'aa');

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

DROP TABLE IF EXISTS `jobs`;
CREATE TABLE IF NOT EXISTS `jobs` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `address` varchar(255) NOT NULL,
  `company` varchar(255) NOT NULL,
  `description` varchar(255) NOT NULL,
  `industry` varchar(255) NOT NULL,
  `salary` varchar(255) NOT NULL,
  `title` varchar(255) NOT NULL,
  `work_type` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `jobs`
--

INSERT INTO `jobs` (`id`, `address`, `company`, `description`, `industry`, `salary`, `title`, `work_type`) VALUES
(1, 'a', 'ALX', 'a', 'a', '099', 'a', 'full-time'),
(3, 'aa', 'ii', 'aa', 'zz', '99', 'a', 'internships'),
(4, 'wherever youd like', 'google', 'you will code a lot and have fun', 'mining', '2000', 'Software engineer', 'internships');

-- --------------------------------------------------------

--
-- Table structure for table `resources`
--

DROP TABLE IF EXISTS `resources`;
CREATE TABLE IF NOT EXISTS `resources` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `address` varchar(255) NOT NULL,
  `description` varchar(255) NOT NULL,
  `details` varchar(255) NOT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `latitude` double NOT NULL,
  `longitude` double NOT NULL,
  `name` varchar(255) NOT NULL,
  `type` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

-- --------------------------------------------------------

--
-- Table structure for table `tourism`
--

DROP TABLE IF EXISTS `tourism`;
CREATE TABLE IF NOT EXISTS `tourism` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `address` varchar(255) NOT NULL,
  `description` varchar(1000) NOT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `latitude` double DEFAULT NULL,
  `longitude` double DEFAULT NULL,
  `name` varchar(255) NOT NULL,
  `type` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `tourism`
--

INSERT INTO `tourism` (`id`, `address`, `description`, `image_url`, `latitude`, `longitude`, `name`, `type`) VALUES
(14, 'Near rabat centre ville i think ?', 'Traditional Moroccan cuisine served in a charming setting with authentic decor.', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXq2S9MiHY9D6dw-XmpJD6AhqRDrueUCp2Ig&s', 0, 0, 'Dar Naji', 'restaurant'),
(15, 'near the café', 'Luxurious stay offering world-class spa facilities and modern amenities for a rejuvenating experience.', 'https://mystartcircle.com/wp-content/uploads/2024/08/getty_529136403_312011.jpg', 0, 0, 'Dawliz Art & Spa', 'hotel'),
(16, 'i dont know', 'Ancient Roman and medieval ruins set amidst serene gardens and a haven for birdwatchers. It’s a peaceful escape steeped in history', 'https://fr.le360.ma/resizer/v2/IW6IVAIYXNCCXMWXGCNLWE53JA.jpg?auth=4ee45676700cb96ed41d42805884f180e3e58647c922bdbdca71881688b4c259&smart=true&width=1216&height=684', 0, 0, 'Chellah', 'attraction'),
(18, 'idk', 'A cozy space for intimate performances, known for showcasing local talent and diverse productions. Perfect for a cultural evening.', 'https://yawatani.com/images/68b4022c-37c1-49b4-8925-905fd434be46.JPG', 0, 0, 'Théâtre La FOL Rabat', 'theatre');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
CREATE TABLE IF NOT EXISTS `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `email` varchar(255) NOT NULL,
  `fullname` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK6dotkott2kjsp8vw4d0m25fb7` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=latin1;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `email`, `fullname`, `password`, `role`) VALUES
(1, 'fzpz@gmail.com', 'fz', '$2a$10$uOinLaf/w0oJjQqJILyOGORXYDP73xnh0qPWTPbSg10UhHWkttIle', 'ADMIN'),
(3, 'mhhhddd@gmail.com', 'fatimazahra', '$2a$10$oU2KV3gd0UqWNNzXRiWKT.PUweb2ufmVv0KOjItjNHDc54f/EICLS', 'USER');
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
