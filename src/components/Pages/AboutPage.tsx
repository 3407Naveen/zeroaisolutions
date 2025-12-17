import React from 'react';
import { Target, Eye, Users, Award } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/autoplay';
import 'swiper/css/navigation';
import naveenImg from '../../assets/photos/naveen.jpg';
import tarunImg from '../../assets/photos/tarun.jpg';
import tharunImg from '../../assets/photos/tharun.png';
import samyukthaImg from '../../assets/photos/samyuktha.jpeg';
import sheerinImg from '../../assets/photos/sheerin.jpeg';
import viswaImg from '../../assets/photos/viswa.jpg';
import santhoshImg from '../../assets/photos/santhosh.jpg';
import akashImg from '../../assets/photos/akash.jpg';
import sivaImg from '../../assets/photos/siva.png';

interface AboutPageProps {
  onNavigateToPortfolio: (portfolioName: string) => void;
}

const AboutPage: React.FC<AboutPageProps> = ({ onNavigateToPortfolio }) => {
  const values = [
    {
      icon: Target,
      title: 'Innovation First',
      description:
        'We push the boundaries of AI technology to create solutions that matter',
    },
    {
      icon: Eye,
      title: 'Transparency',
      description: 'Open and honest communication in everything we do',
    },
    {
      icon: Users,
      title: 'Community',
      description:
        'Building an inclusive ecosystem where everyone can thrive',
    },
    {
      icon: Award,
      title: 'Excellence',
      description:
        'Commitment to delivering the highest quality solutions',
    },
  ];

  const team = [
    {
      name: 'Tarun DB',
      role: 'Founder',
      image: tarunImg,
      description:
        'Passionate innovator with expertise in Artificial Intelligence and Machine Learning, focused on creating impactful and accessible tech solutions.',
    },
    {
      name: 'Naveen S',
      role: 'Co-Founder',
      image: naveenImg,
      description: 'MERN Stack Developer skilled in building dynamic, scalable, and user-friendly web applications.',
    },
    {
      name: 'Samyuktha P',
      role: 'Co-Founder',
      image: samyukthaImg,
      description:
        'Full Stack Developer with strong expertise in front-end development and database management, building seamless and efficient web applications',
    }, {
      name: 'Sheerin Farhana M',
      role: 'Co-Founder',
      image: sheerinImg,
      description:
        'Front-End Developer passionate about building responsive, user-centric web applications with React, TypeScript, and Tailwind CSS.',
    },
    {
      name: 'Siva Sujeeeth P',
      role: 'Co-Founder',
      image: sivaImg,
      description: 'Build, train, and deploy machine learning models.',
    },
    {
      name: 'Vishva B',
      role: 'Co-Founder',
      image: viswaImg,
      description:
        'Frontend Developer with basic skills in building responsive web interfaces.',
    },
    {
      name: 'Tharun S',
      role: 'Co-Founder',
      image: tharunImg,
      description:
        'Data Analyst skilled in turning complex data into actionable insights to drive smarter decisions.',
    },
    {
      name: 'Santhosh S',
      role: 'Co-Founder',
      image: santhoshImg,
      description: 'Full Stack Developer specializing in building robust, scalable, and user-friendly web applications across front-end and back-end technologies.',
    },
    {
      name: 'Akash C',
      role: 'Co-Founder',
      image: akashImg,
      description:
        'Cybersecurity enthusiast focused on protecting systems and data from threats.',
    },
  ];

  // Map team member names to portfolio routes
  const getPortfolioRoute = (name: string): string => {
    const nameMap: { [key: string]: string } = {
      'Tarun DB': 'tarun',
      'Naveen S': 'naveen',
      'Samyuktha P': 'samyuktha',
      'Sheerin Farhana M': 'sheerin',
      'Siva Sujeeeth P': 'siva',
      'Vishva B': 'vishva',
      'Tharun S': 'tharun',
      'Santhosh S': 'santhosh',
      'Akash C': 'akash',
    };
    return nameMap[name] || name.toLowerCase().split(' ')[0];
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-purple-900 to-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-6">About Zero AI Solution</h1>
          <p className="text-xl text-purple-200 max-w-3xl mx-auto">
            We're on a mission to democratize artificial intelligence and make
            cutting-edge AI technology accessible to everyone, from individual
            developers to large enterprises.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Our mission is to understand real human and business challenges and transform them into intelligent, innovative, and scalable AI products that solve problems efficiently and create meaningful impact
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Our Vision
              </h3>
              <p className="text-gray-700 leading-relaxed">
                To establish Zero AI Solutions as a global leader in identifying real human challenges and delivering precise, impactful AI-powered software innovations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            loop={true}
            spaceBetween={30}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {values.map((item, index) => {
              const Icon = item.icon;
              return (
                <SwiperSlide key={index}>
                  <div className="bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-xl transition-shadow duration-300">
                    <div className="flex justify-center mb-4">
                      <Icon className="w-12 h-12 text-purple-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600">
              The brilliant minds behind Zero AI Solution
            </p>
          </div>

          <Swiper
            modules={[Autoplay, Navigation]}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            navigation={true}
            loop={true}
            spaceBetween={30}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {team.map((member, index) => (
              <SwiperSlide key={index}>
                <button
                  className="w-full text-center group cursor-pointer bg-white hover:bg-gray-50 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl border-2 border-transparent hover:border-purple-200"
                  onClick={() => {
                    const portfolioRoute = getPortfolioRoute(member.name);
                    onNavigateToPortfolio(portfolioRoute);
                  }}
                >
                  <div className="relative mb-6 mx-auto w-48 h-48">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full rounded-full object-cover shadow-lg group-hover:shadow-xl transition-shadow duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-purple-600 font-semibold mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600">{member.description}</p>
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>


      {/* Stats */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Impact</h2>
            <p className="text-xl text-blue-100">
              Numbers that reflect our commitment to excellence
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">10+</div>
              <div className="text-blue-200">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">3+</div>
              <div className="text-blue-200">AI Models</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">0</div>
              <div className="text-blue-200">Hackathons</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">1+</div>
              <div className="text-blue-200">Countries</div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutPage;
