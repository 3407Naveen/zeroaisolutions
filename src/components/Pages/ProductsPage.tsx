import React from 'react';

const FloatingSphere: React.FC<{
  size: number;
  top: string;
  left: string;
  delay: number;
  duration: number;
}> = ({ size, top, left, delay, duration }) => (
  <div
    className="absolute rounded-full opacity-20"
    style={{
      width: `${size}px`,
      height: `${size}px`,
      top,
      left,
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      animation: `float ${duration}s ease-in-out infinite`,
      animationDelay: `${delay}s`,
      filter: 'blur(2px)',
    }}
  />
);

const ProductsPage: React.FC = () => {
  return (
    <>
      <style>
  {`
    @keyframes float {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      33% { transform: translateY(-20px) rotate(120deg); }
      66% { transform: translateY(15px) rotate(240deg); }
    }

    @keyframes pulse-glow {
      0%, 100% { opacity: 0.3; transform: scale(1); }
      50% { opacity: 0.6; transform: scale(1.05); }
    }

    body {
      overflow-x: hidden;
    }
  `}
</style>


      <div className="relative min-h-screen bg-gradient-to-br from-indigo-900 via-blue-950 to-blue-900 overflow-hidden">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-800/30 via-blue-900 to-indigo-900/40 animate-pulse pointer-events-none"></div>

        {/* Floating Spheres */}
        <FloatingSphere size={120} top="10%" left="15%" delay={0} duration={6} />
        <FloatingSphere size={80} top="20%" left="85%" delay={1} duration={8} />
        <FloatingSphere size={100} top="60%" left="10%" delay={2} duration={7} />
        <FloatingSphere size={60} top="70%" left="80%" delay={0.5} duration={9} />
        <FloatingSphere size={90} top="30%" left="70%" delay={1.5} duration={5} />
        <FloatingSphere size={70} top="50%" left="25%" delay={3} duration={6} />
        <FloatingSphere size={110} top="80%" left="60%" delay={2.5} duration={8} />
        <FloatingSphere size={40} top="25%" left="40%" delay={1} duration={10} />
        <FloatingSphere size={35} top="75%" left="90%" delay={2} duration={7} />
        <FloatingSphere size={45} top="15%" left="60%" delay={0.5} duration={9} />

        {/* Main Content */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">

          <div className="space-y-8 md:space-y-12">
            <p className="text-white/80 text-lg md:text-xl lg:text-2xl font-light tracking-wide">
              Something great is on the way
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white tracking-wider leading-tight">
               DEBUTING SOON!
            </h1>
            <p className="text-white/60 text-sm md:text-base max-w-md mx-auto leading-relaxed">
              We're working hard to bring you something amazing. Stay tuned for the big reveal.
            </p>
          </div>
        </div>

        {/* Subtle Overlay for Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none"></div>
      </div>
    </>
  );
};

export default ProductsPage;
